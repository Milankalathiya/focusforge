import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { createServerSupabaseClient } from "@/lib/supabase-server";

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

        const { taskName } = await request.json();

        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content: `You are a focus and concentration expert. Based on a task name, suggest ONE ideal focus soundtrack. Return valid JSON only: { "suggestion": "string description", "youtubeQuery": "string for YouTube search", "spotifyQuery": "string for Spotify search" }`,
                },
                {
                    role: "user",
                    content: `Task: "${taskName}"\n\nSuggest the best focus sound environment for this task. Be specific (e.g., "Lo-fi hip hop beats", "Brown noise", "Rain + coffee shop ambience", "Classical piano").`,
                },
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 200,
        });

        const raw = completion.choices[0]?.message?.content;
        if (!raw) throw new Error("No suggestion");
        const suggestion = JSON.parse(raw);

        return NextResponse.json(suggestion);
    } catch (error) {
        console.error("Focus sound error:", error);
        // Graceful fallback — don't crash focus mode if AI fails
        return NextResponse.json(
            { suggestion: "Lo-fi hip hop beats", youtubeQuery: "lofi hip hop study beats", spotifyQuery: "lofi focus" },
            { status: 200 }
        );
    }
}
