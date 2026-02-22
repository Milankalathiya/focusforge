import { google } from "googleapis";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";

function getOAuth2Client() {
    return new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/google/callback`
    );
}

export async function GET() {
    try {
        const cookieStore = await cookies();
        const tokenCookie = cookieStore.get("google_calendar_token");

        if (!tokenCookie) {
            return NextResponse.json({ error: "Not connected to Google Calendar" }, { status: 401 });
        }

        const tokens = JSON.parse(tokenCookie.value);
        const oauth2Client = getOAuth2Client();
        oauth2Client.setCredentials(tokens);

        const calendar = google.calendar({ version: "v3", auth: oauth2Client });

        // Get today's events
        const now = new Date();
        const startOfDay = new Date(now);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);

        const response = await calendar.events.list({
            calendarId: "primary",
            timeMin: startOfDay.toISOString(),
            timeMax: endOfDay.toISOString(),
            singleEvents: true,
            orderBy: "startTime",
        });

        const events = (response.data.items || [])
            .filter((e) => e.status !== "cancelled")
            .map((e) => ({
                id: e.id || crypto.randomUUID(),
                summary: e.summary || "Busy",
                start: e.start?.dateTime
                    ? new Date(e.start.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "All day",
                end: e.end?.dateTime
                    ? new Date(e.end.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "",
            }));

        return NextResponse.json({ events });
    } catch (err) {
        console.error("Calendar fetch error:", err);
        return NextResponse.json({ error: "Failed to fetch calendar events" }, { status: 500 });
    }
}
