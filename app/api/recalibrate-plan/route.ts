import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { buildRecalibratePrompt } from "@/lib/prompts";
import type { CalendarEvent } from "@/lib/types";

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY || "placeholder",
    baseURL: "https://api.groq.com/openai/v1",
});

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
            planId,
            currentTime,
            remainingTasks,
            lockedEvents,
        }: {
            planId: string;
            currentTime: string;
            remainingTasks: string[];
            lockedEvents: CalendarEvent[];
        } = body;

        const { systemPrompt, userPrompt } = buildRecalibratePrompt(
            currentTime,
            remainingTasks,
            lockedEvents
        );

        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" },
            temperature: 0.3,
            max_tokens: 1200,
        });

        const raw = completion.choices[0]?.message?.content;
        if (!raw) throw new Error("No response from AI");

        const newPlan = JSON.parse(raw);

        // Update plan in Supabase if planId provided
        if (planId) {
            await supabase
                .from("plans")
                .update({ plan_json: newPlan })
                .eq("id", planId)
                .eq("user_id", user.id);
        }

        return NextResponse.json({ plan: newPlan });
    } catch (error) {
        console.error("Recalibrate error:", error);
        return NextResponse.json(
            { error: "Failed to recalibrate plan. Please try again." },
            { status: 500 }
        );
    }
}
