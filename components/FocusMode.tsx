"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ExternalLink, Music } from "lucide-react";
import type { PlanBlock } from "@/lib/types";

interface FocusModeProps {
    block: PlanBlock;
    motivation: string;
    onClose: () => void;
}

export default function FocusMode({ block, motivation, onClose }: FocusModeProps) {
    const [secondsLeft, setSecondsLeft] = useState(() => {
        const match = block.duration.match(/(\d+)/);
        return match ? parseInt(match[1]) * 60 : 25 * 60;
    });
    const [soundSuggestion, setSoundSuggestion] = useState<{
        suggestion: string;
        youtubeQuery: string;
        spotifyQuery: string;
    } | null>(null);
    const [running, setRunning] = useState(true);

    const fetchSound = useCallback(async () => {
        try {
            const res = await fetch("/api/focus-sound", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ taskName: block.task }),
            });
            if (res.ok) {
                const data = await res.json();
                setSoundSuggestion(data);
            }
        } catch {
            setSoundSuggestion({
                suggestion: "Lo-fi hip hop beats",
                youtubeQuery: "lofi hip hop study beats",
                spotifyQuery: "lofi focus",
            });
        }
    }, [block.task]);

    useEffect(() => {
        fetchSound();
    }, [fetchSound]);

    useEffect(() => {
        if (!running || secondsLeft <= 0) return;
        const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
        return () => clearInterval(id);
    }, [running, secondsLeft]);

    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    const totalSecs = (() => {
        const match = block.duration.match(/(\d+)/);
        return match ? parseInt(match[1]) * 60 : 25 * 60;
    })();
    const progress = ((totalSecs - secondsLeft) / totalSecs) * 100;
    const done = secondsLeft === 0;

    return (
        <div className="fixed inset-0 bg-ink-900/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-8 animate-fade-in">
            {/* Close */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-stone-500 hover:text-stone-300 transition-colors p-2"
                aria-label="Exit focus mode"
            >
                <X size={20} />
            </button>

            {/* Status */}
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-8">
                {done ? "✓ Session Complete" : "Focus Mode"}
            </p>

            {/* Task */}
            <h1 className="font-display text-3xl md:text-4xl font-bold text-beige-200 text-center mb-2 max-w-xl">
                {block.task}
            </h1>
            <p className="text-stone-400 text-sm mb-12">{block.duration} block</p>

            {/* Timer ring */}
            <div className="relative w-48 h-48 mb-12">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="#2C2C2C" strokeWidth="4" />
                    <circle
                        cx="50"
                        cy="50"
                        r="46"
                        fill="none"
                        stroke={done ? "#6B8F71" : "#8FB494"}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 46}`}
                        strokeDashoffset={`${2 * Math.PI * 46 * (1 - progress / 100)}`}
                        className="transition-all duration-1000"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-4xl font-bold text-beige-200">
                        {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
                    </span>
                    {!done && (
                        <button
                            onClick={() => setRunning((r) => !r)}
                            className="text-xs text-stone-500 hover:text-stone-300 transition-colors mt-1"
                        >
                            {running ? "pause" : "resume"}
                        </button>
                    )}
                </div>
            </div>

            {/* Motivation */}
            <p className="text-sm text-stone-400 italic text-center max-w-sm mb-10">
                &ldquo;{motivation}&rdquo;
            </p>

            {/* Sound suggestion */}
            {soundSuggestion && (
                <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 max-w-sm w-full">
                    <Music size={18} className="text-stone-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                        <p className="text-xs text-stone-400 truncate">
                            🎵 {soundSuggestion.suggestion}
                        </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                        <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(soundSuggestion.youtubeQuery)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1"
                        >
                            YT <ExternalLink size={10} />
                        </a>
                        <a
                            href={`https://open.spotify.com/search/${encodeURIComponent(soundSuggestion.spotifyQuery)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-green-400 hover:text-green-300 transition-colors flex items-center gap-1"
                        >
                            Spotify <ExternalLink size={10} />
                        </a>
                    </div>
                </div>
            )}

            {done && (
                <button
                    onClick={onClose}
                    className="mt-8 btn-sage px-8 py-3"
                >
                    ✓ Done — Back to Plan
                </button>
            )}
        </div>
    );
}
