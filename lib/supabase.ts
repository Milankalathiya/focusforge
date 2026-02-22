import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    // Fallback placeholders let the app render without .env.local set.
    // Real auth calls will fail gracefully instead of crashing on startup.
    const url =
        process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
    const key =
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

    return createBrowserClient(url, key);
}
