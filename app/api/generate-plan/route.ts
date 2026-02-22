import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { buildGeneratePrompt } from "@/lib/prompts";
import type { Framework, EnergyMode, CalendarEvent } from "@/lib/types";

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY || "placeholder",
    baseURL: "https://api.groq.com/openai/v1",
});

/**
 * Parse wake time and sleep hours from user text and compute a hard sleep deadline.
 * E.g. "wake at 5" + "7 hour sleep" → "10:00 PM"
 */
function computeSleepDeadline(text: string): string | undefined {
    const lower = text.toLowerCase();

    // Extract wake hour — matches "wake at 5", "wake up at 5:30", "woke at 6", "i wake 5"
    const wakeMatch = lower.match(/wake(?:\s+up)?(?:\s+at)?\s+(\d{1,2})(?::(\d{2}))?/);
    if (!wakeMatch) return undefined;

    const wakeHour = parseInt(wakeMatch[1], 10);
    const wakeMinute = parseInt(wakeMatch[2] || "0", 10);

    // Extract sleep hours — matches "6-7 hour", "7 hour sleep", "6 hours"
    const sleepMatch = lower.match(/(\d+)(?:\s*[-–]\s*(\d+))?\s*h(?:ou)?r/);
    if (!sleepMatch) return undefined;

    // Use the LARGER value for safety (e.g. "6-7 hours" → use 7)
    const sleepHours = sleepMatch[2]
        ? Math.max(parseInt(sleepMatch[1], 10), parseInt(sleepMatch[2], 10))
        : parseInt(sleepMatch[1], 10);

    // Wake time is AM — treat as next-day 0-11 AM
    // Sleep deadline = wake time - sleep hours (same day or previous "tonight")
    const wakeMinutesFromMidnight = wakeHour * 60 + wakeMinute; // e.g. 5:00 AM = 300
    let sleepMinutesFromMidnight = wakeMinutesFromMidnight - sleepHours * 60;

    // If result is negative (e.g. wake 1 AM - 8hr = -420), add 24 hours
    if (sleepMinutesFromMidnight < 0) {
        sleepMinutesFromMidnight += 24 * 60;
    }

    const deadlineHour = Math.floor(sleepMinutesFromMidnight / 60);
    const deadlineMinute = sleepMinutesFromMidnight % 60;

    const period = deadlineHour < 12 ? "AM" : "PM";
    const hour12 = deadlineHour === 0 ? 12 : deadlineHour > 12 ? deadlineHour - 12 : deadlineHour;
    const minuteStr = deadlineMinute.toString().padStart(2, "0");

    return `${hour12}:${minuteStr} ${period}`;
}

export async function POST(request: NextRequest) {
    try {
        const supabase = await createServerSupabaseClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const {
            tasks,
            framework,
            energy,
            calendarEvents,
            currentTime,
            currentDate,
        }: {
            tasks: string;
            framework: Framework;
            energy: EnergyMode;
            calendarEvents?: CalendarEvent[];
            currentTime?: string;
            currentDate?: string;
        } = body;

        if (!tasks || tasks.trim().length < 3) {
            return NextResponse.json(
                { error: "Please enter at least a few tasks." },
                { status: 400 }
            );
        }

        // Compute sleep deadline in code — don't trust AI to do arithmetic
        const sleepDeadline = computeSleepDeadline(tasks);
        if (sleepDeadline) {
            console.log(`🌙 Sleep deadline computed: ${sleepDeadline}`);
        }

        const { systemPrompt, userPrompt } = buildGeneratePrompt({
            tasks,
            framework,
            energy,
            calendarEvents,
            currentTime,
            currentDate,
            sleepDeadline,
        });

        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" },
            temperature: 0.3,
            max_tokens: 2000,
        });

        const raw = completion.choices[0]?.message?.content;
        if (!raw) throw new Error("No response from AI");

        const planJson = JSON.parse(raw);

        // Save to Supabase
        const { data: plan, error: dbError } = await supabase
            .from("plans")
            .insert({
                user_id: user.id,
                tasks_input: tasks,
                framework,
                energy_state: energy,
                plan_json: planJson,
                calendar_events: calendarEvents ?? null,
                recalibration_count: 0,
                completion_pct: 0,
            })
            .select()
            .single();

        if (dbError) {
            console.error("DB error:", dbError);
            return NextResponse.json({ plan: planJson, planId: null });
        }

        return NextResponse.json({ plan: planJson, planId: plan.id });
    } catch (error) {
        console.error("Generate plan error:", error);
        return NextResponse.json(
            { error: "Failed to generate plan. Please try again." },
            { status: 500 }
        );
    }
}
