"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { Zap, Eye, EyeOff } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const supabase = createClient();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        });

        if (error) {
            setError(error.message);
        } else {
            // Try to log in immediately (if email confirmation is off)
            const { error: loginErr } = await supabase.auth.signInWithPassword({ email, password });
            if (!loginErr) {
                router.push("/dashboard");
                router.refresh();
            } else {
                setMessage("Account created! Please check your email to confirm, then sign in.");
            }
        }
        setLoading(false);
    }

    return (
        <div className="min-h-screen bg-beige-50 flex flex-col">
            <nav className="px-6 py-5">
                <Link href="/" className="flex items-center gap-2 w-fit">
                    <div className="w-7 h-7 rounded-lg bg-ink-900 flex items-center justify-center">
                        <Zap size={14} className="text-beige-200" />
                    </div>
                    <span className="font-display font-bold text-ink-900 text-sm tracking-tight">FocusForge</span>
                </Link>
            </nav>

            <div className="flex-1 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-sm animate-fade-in">
                    <div className="text-center mb-8">
                        <h1 className="font-display text-2xl font-bold text-ink-900 mb-2">Create your account</h1>
                        <p className="text-stone-400 text-sm">Free forever. No credit card required.</p>
                    </div>

                    {message ? (
                        <div className="px-5 py-4 bg-sage-50 border border-sage-200 rounded-xl text-sage-600 text-sm text-center">
                            {message}
                            <Link href="/login" className="block mt-3 font-semibold text-sage-500 hover:text-sage-600 transition-colors">
                                Go to Sign In →
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div>
                                <label className="label" htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    className="input-field"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <label className="label" htmlFor="password">Password</label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        className="input-field pr-12"
                                        placeholder="At least 6 characters"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-500 transition-colors"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full mt-2"
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <span className="inline-block w-4 h-4 border-2 border-beige-300 border-t-transparent rounded-full animate-spin" />
                                        Creating account…
                                    </span>
                                ) : "Get Started Free"}
                            </button>

                            <p className="text-center text-xs text-stone-400 mt-1">
                                By signing up you agree to our terms & privacy policy.
                            </p>
                        </form>
                    )}

                    <p className="text-center text-sm text-stone-400 mt-6">
                        Already have an account?{" "}
                        <Link href="/login" className="text-sage-500 font-semibold hover:text-sage-600 transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
