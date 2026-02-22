"use client";

import type { Framework } from "@/lib/types";
import clsx from "clsx";

interface FrameworkSelectorProps {
    value: Framework;
    onChange: (v: Framework) => void;
}

const frameworks: { value: Framework; label: string; emoji: string; desc: string }[] = [
    { value: "time_blocking", label: "Time Blocking", emoji: "🗓", desc: "Dedicated slots" },
    { value: "pomodoro", label: "Pomodoro", emoji: "🍅", desc: "25 min sprints" },
    { value: "eisenhower", label: "Eisenhower", emoji: "⚖️", desc: "Priority matrix" },
    { value: "eat_the_frog", label: "Eat The Frog", emoji: "🐸", desc: "Hardest first" },
    { value: "ai_choose", label: "AI Choose", emoji: "✦", desc: "Let AI decide" },
];

export default function FrameworkSelector({ value, onChange }: FrameworkSelectorProps) {
    return (
        <div>
            <label className="label">Productivity Framework</label>
            <div className="flex flex-wrap gap-2">
                {frameworks.map((fw) => (
                    <button
                        key={fw.value}
                        type="button"
                        onClick={() => onChange(fw.value)}
                        className={clsx(
                            "flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200",
                            value === fw.value
                                ? "bg-ink-900 text-beige-200 border-ink-900 shadow-sm"
                                : "bg-beige-50 text-ink-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                        )}
                    >
                        <span>{fw.emoji}</span>
                        <span>{fw.label}</span>
                    </button>
                ))}
            </div>
            <p className="text-xs text-stone-400 mt-2">
                {frameworks.find((f) => f.value === value)?.desc}
            </p>
        </div>
    );
}
