import Link from "next/link";
import {
    Zap,
    Brain,
    Calendar,
    Share2,
    ArrowRight,
    CheckCircle,
} from "lucide-react";

const features = [
    {
        icon: Brain,
        title: "AI Structured Plan",
        description:
            "Your scattered thoughts become a clear, time-blocked schedule. No more staring at a blank calendar.",
    },
    {
        icon: Calendar,
        title: "Proven Frameworks",
        description:
            "Choose Time Blocking, Pomodoro, Eisenhower Matrix, or let AI pick the best method for your day.",
    },
    {
        icon: Share2,
        title: "Shareable Daily Visual",
        description:
            "Download your plan as a beautiful infographic. Share it, pin it, live it.",
    },
];

const testimonials = [
    {
        quote: "I went from anxious doom-scrolling to actually finishing my thesis chapter. In one day.",
        name: "Priya S.",
        role: "PhD Student",
        initials: "PS",
    },
    {
        quote: "The recalibrate button saved my afternoon when a meeting ran long. Instant new plan.",
        name: "Marcus R.",
        role: "Freelance Designer",
        initials: "MR",
    },
    {
        quote: "Finally an AI tool that feels calm and intelligent. Not overwhelming.",
        name: "Ayu K.",
        role: "Startup Founder",
        initials: "AK",
    },
];

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-beige-50">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-beige-50/80 backdrop-blur-xl border-b border-stone-100 px-6 py-4">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-ink-900 flex items-center justify-center">
                            <Zap size={16} className="text-beige-200" />
                        </div>
                        <span className="font-display font-bold text-ink-900 tracking-tight">
                            FocusForge
                        </span>
                    </Link>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-ink-600 hover:text-ink-900 transition-colors px-3 py-1.5"
                        >
                            Sign in
                        </Link>
                        <Link href="/signup" className="btn-primary py-2 text-xs">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-50 border border-sage-100 rounded-full text-sage-600 text-xs font-semibold mb-8 animate-fade-in">
                    <Zap size={12} />
                    AI-Powered Productivity Engine
                </div>

                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-ink-900 leading-[1.05] tracking-tight mb-6 animate-slide-up">
                    Turn Your Brain Dump
                    <br />
                    <span className="text-sage-400">Into a Focused Day</span>
                </h1>

                <p className="text-lg md:text-xl text-stone-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
                    Stop drowning in tasks. Paste everything on your mind, pick a
                    framework, and get a calm, structured execution plan in 10 seconds.
                    For students, creators, and freelancers.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
                    <Link href="/signup" className="btn-primary gap-2 px-8 py-4 text-base">
                        Generate My Plan
                        <ArrowRight size={18} />
                    </Link>
                    <Link
                        href="/login"
                        className="text-sm text-stone-400 hover:text-ink-900 transition-colors font-medium"
                    >
                        Already have an account? Sign in →
                    </Link>
                </div>

                {/* Social proof */}
                <div className="mt-10 flex items-center justify-center gap-6 text-xs text-stone-400 animate-fade-in">
                    {["Free forever", "No credit card", "Works in 10 seconds"].map(
                        (item) => (
                            <span key={item} className="flex items-center gap-1.5">
                                <CheckCircle size={12} className="text-sage-400" />
                                {item}
                            </span>
                        )
                    )}
                </div>
            </section>

            {/* Visual Demo Mockup */}
            <section className="max-w-4xl mx-auto px-6 pb-20">
                <div className="bg-white/60 backdrop-blur-sm border border-stone-100 rounded-3xl p-8 shadow-lg animate-fade-in">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 rounded-full bg-red-300" />
                        <div className="w-3 h-3 rounded-full bg-yellow-300" />
                        <div className="w-3 h-3 rounded-full bg-green-300" />
                        <span className="ml-3 text-xs text-stone-400 font-mono">FocusForge — Today&apos;s Plan</span>
                    </div>

                    {/* Mock plan */}
                    <div className="space-y-3">
                        {[
                            { time: "9:00 AM", task: "Deep Work: Thesis Chapter 3", duration: "90 min", color: "bg-sage-400", priority: "High" },
                            { time: "10:30 AM", task: "Email responses + Slack", duration: "30 min", color: "bg-stone-300", priority: "Medium" },
                            { time: "11:00 AM", task: "Study — Lecture review", duration: "60 min", color: "bg-sage-300", priority: "High" },
                            { time: "12:30 PM", task: "Lunch break + walk", duration: "45 min", color: "bg-beige-300", priority: "Rest" },
                            { time: "2:00 PM", task: "Call Mom", duration: "20 min", color: "bg-stone-200", priority: "Low" },
                        ].map((block, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-4 p-3 bg-beige-50 rounded-xl border border-stone-100"
                            >
                                <span className="text-xs font-mono text-stone-400 w-20 shrink-0">
                                    {block.time}
                                </span>
                                <div
                                    className={`w-1.5 h-10 rounded-full ${block.color} shrink-0`}
                                />
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-ink-900">{block.task}</p>
                                    <p className="text-xs text-stone-400">{block.duration}</p>
                                </div>
                                <span className="text-xs text-stone-400 border border-stone-200 rounded-full px-2 py-0.5 hidden sm:block">
                                    {block.priority}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-100 text-center">
                        <p className="text-xs text-stone-400 italic">
                            💡 &ldquo;One focused hour beats six scattered ones. You&apos;ve got this today.&rdquo;
                        </p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-5xl mx-auto px-6 py-20">
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-900 mb-3">
                        Everything you need. Nothing you don&apos;t.
                    </h2>
                    <p className="text-stone-400 text-base">
                        Built for the brain that has too much going on.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className="bg-white/60 backdrop-blur-sm border border-stone-100 rounded-2xl p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-10 h-10 rounded-xl bg-sage-50 border border-sage-100 flex items-center justify-center mb-4">
                                <feature.icon size={20} className="text-sage-500" />
                            </div>
                            <h3 className="font-display font-bold text-ink-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-stone-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="bg-ink-900 py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-beige-200 mb-3">
                        How it works
                    </h2>
                    <p className="text-stone-400 mb-16">Three steps to a focused day.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: "01", title: "Dump Everything", desc: "Type all your tasks, no matter how messy. FocusForge handles the chaos." },
                            { step: "02", title: "Pick Your Mode", desc: "Choose your energy level and productivity framework. Or let AI choose for you." },
                            { step: "03", title: "Execute with Calm", desc: "Get your visual plan instantly. Start tasks in focus mode. Recalibrate if things shift." },
                        ].map((item, i) => (
                            <div key={i} className="text-left">
                                <div className="text-4xl font-display font-bold text-stone-600 mb-3">
                                    {item.step}
                                </div>
                                <h3 className="font-display font-bold text-beige-200 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-stone-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-5xl mx-auto px-6 py-20">
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl font-bold text-ink-900 mb-3">
                        People are actually doing things
                    </h2>
                    <p className="text-stone-400 text-sm">No fake reviews. Just real outcomes.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="bg-white/60 border border-stone-100 rounded-2xl p-6"
                        >
                            <p className="text-sm text-ink-700 leading-relaxed mb-5 italic">
                                &ldquo;{t.quote}&rdquo;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center text-xs font-bold text-sage-600">
                                    {t.initials}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-ink-900">{t.name}</p>
                                    <p className="text-xs text-stone-400">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-3xl mx-auto px-6 py-20 text-center">
                <h2 className="font-display text-4xl md:text-5xl font-bold text-ink-900 mb-4">
                    Ready to forge your focus?
                </h2>
                <p className="text-stone-400 mb-8">
                    Join thousands turning chaos into clarity every morning.
                </p>
                <Link href="/signup" className="btn-primary gap-2 px-10 py-4 text-base inline-flex">
                    Start for Free
                    <ArrowRight size={18} />
                </Link>
            </section>

            {/* Footer */}
            <footer className="border-t border-stone-100 px-6 py-8">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-ink-900 flex items-center justify-center">
                            <Zap size={12} className="text-beige-200" />
                        </div>
                        <span className="font-display font-bold text-ink-900 text-sm">FocusForge</span>
                    </div>
                    <p className="text-xs text-stone-400">
                        © 2026 FocusForge — AI-powered productivity execution.
                    </p>
                    <div className="flex gap-4 text-xs text-stone-400">
                        <Link href="/login" className="hover:text-ink-900 transition-colors">Sign In</Link>
                        <Link href="/signup" className="hover:text-ink-900 transition-colors">Sign Up</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
