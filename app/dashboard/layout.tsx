import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import Link from "next/link";
import { Zap, LogOut } from "lucide-react";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createServerSupabaseClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-beige-50">
            {/* Minimal navbar */}
            <nav className="sticky top-0 z-40 bg-beige-50/80 backdrop-blur-xl border-b border-stone-100 px-6 py-4">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-ink-900 flex items-center justify-center">
                            <Zap size={14} className="text-beige-200" />
                        </div>
                        <span className="font-display font-bold text-ink-900 text-sm tracking-tight">
                            FocusForge
                        </span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <span className="text-xs text-stone-400 hidden sm:block">
                            {user.email}
                        </span>
                        <form action="/api/auth/signout" method="POST">
                            <button
                                type="submit"
                                className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-ink-900 transition-colors px-2 py-1"
                            >
                                <LogOut size={13} />
                                Sign out
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            {/* Page content */}
            <main className="max-w-4xl mx-auto px-6 py-10">{children}</main>
        </div>
    );
}
