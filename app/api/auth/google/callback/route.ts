import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export const runtime = "nodejs";

const REDIRECT_URI = "http://localhost:3000/api/auth/google/callback";

function getOAuth2Client() {
    return new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        REDIRECT_URI
    );
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error || !code) {
        console.error("Google OAuth error:", error);
        return NextResponse.redirect(
            new URL("/dashboard?calendar_error=access_denied", request.url)
        );
    }

    try {
        const oauth2Client = getOAuth2Client();
        const { tokens } = await oauth2Client.getToken(code);
        console.log("✅ Google tokens received successfully");

        const cookieStore = await cookies();
        cookieStore.set("google_calendar_token", JSON.stringify(tokens), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60, // 1 hour
            path: "/",
        });

        return NextResponse.redirect(
            new URL("/dashboard?calendar_connected=true", request.url)
        );
    } catch (err) {
        console.error("Google token exchange error:", err);
        return NextResponse.redirect(
            new URL("/dashboard?calendar_error=token_exchange_failed", request.url)
        );
    }
}
