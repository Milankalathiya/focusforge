import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
    try {
        const notionApiKey = process.env.NOTION_API_KEY;
        if (!notionApiKey) {
            return NextResponse.json({ error: "Notion not configured" }, { status: 500 });
        }

        const supabase = await createServerSupabaseClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { plan, pageTitle } = await request.json();
        const { Client } = await import("@notionhq/client");
        const notion = new Client({ auth: notionApiKey });

        const today = new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });

        // Build Notion blocks from plan
        const blocks = [
            {
                object: "block" as const,
                type: "callout" as const,
                callout: {
                    rich_text: [{ type: "text" as const, text: { content: `💡 ${plan.motivation}` } }],
                    icon: { type: "emoji" as const, emoji: "⚡" as const },
                    color: "gray_background" as const,
                },
            },
            {
                object: "block" as const,
                type: "divider" as const,
                divider: {},
            },
            ...plan.blocks.map((block: { time: string; task: string; duration: string; notes: string; priority: string }) => ({
                object: "block" as const,
                type: "bulleted_list_item" as const,
                bulleted_list_item: {
                    rich_text: [
                        {
                            type: "text" as const,
                            text: { content: `${block.time} — ${block.task} (${block.duration})` },
                            annotations: { bold: block.priority === "high" },
                        },
                        ...(block.notes
                            ? [{ type: "text" as const, text: { content: `\n   📝 ${block.notes}` } }]
                            : []),
                    ],
                },
            })),
        ];

        const response = await notion.pages.create({
            parent: { type: "database_id", database_id: process.env.NOTION_DATABASE_ID! },
            properties: {
                title: {
                    title: [{ text: { content: pageTitle || `${today} — Execution Plan` } }],
                },
            },
            children: blocks,
        });

        return NextResponse.json({ url: (response as { url: string }).url });
    } catch (error) {
        console.error("Notion export error:", error);
        return NextResponse.json(
            { error: "Failed to export to Notion. Check your API key and database ID." },
            { status: 500 }
        );
    }
}
