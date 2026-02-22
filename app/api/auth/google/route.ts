import { google } from "googleapis";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Hardcoded redirect URI — must match EXACTLY what's in Google Cloud Console
const REDIRECT_URI = "http://localhost:3000/api/auth/google/callback";

function getOAuth2Client() {
    return new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        REDIRECT_URI
    );
}

export async function GET() {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        return NextResponse.json(
            { error: "Google Calendar integration is not configured. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your .env.local to enable it." },
            { status: 501 }
        );
    }

    const oauth2Client = getOAuth2Client();

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        scope: ["https://www.googleapis.com/auth/calendar.readonly"],
        prompt: "consent",
    });

    // Log the exact redirect_uri so you can verify it matches Google Cloud Console
    console.log("🔑 Google OAuth redirect_uri:", REDIRECT_URI);
    console.log("🔗 Auth URL:", authUrl);

    return NextResponse.redirect(authUrl);
}
