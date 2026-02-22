"use client";

import { useState, useRef } from "react";
import { Download, Copy, RefreshCw, ExternalLink, Play, CheckCircle2 } from "lucide-react";
import type { PlanBlock } from "@/lib/types";
import clsx from "clsx";

interface PlanTimelineProps {
    plan: { motivation: string; blocks: PlanBlock[] };
    planId: string | null;
    onRecalibrate: (incompleteBlocks: PlanBlock[]) => void;
    recalibrating: boolean;
    onStartFocus: (block: PlanBlock) => void;
    onExportNotion: () => void;
    notionExporting: boolean;
}

const priorityColors: Record<string, string> = {
    high: "bg-sage-400",
    medium: "bg-stone-300",
    low: "bg-beige-300",
};

const priorityBadge: Record<string, string> = {
    high: "bg-sage-50 text-sage-600 border-sage-200",
    medium: "bg-stone-50 text-stone-500 border-stone-200",
    low: "bg-beige-200 text-ink-500 border-beige-300",
};

export default function PlanTimeline({
    plan,
    planId,
    onRecalibrate,
    recalibrating,
    onStartFocus,
    onExportNotion,
    notionExporting,
}: PlanTimelineProps) {
    const [completed, setCompleted] = useState<Set<number>>(new Set());
    const [copied, setCopied] = useState(false);
    const timelineRef = useRef<HTMLDivElement>(null);

    function toggleComplete(i: number) {
        setCompleted((prev) => {
            const next = new Set(prev);
            next.has(i) ? next.delete(i) : next.add(i);
            return next;
        });
    }

    async function downloadPNG() {
        if (!timelineRef.current) return;
        const html2canvas = (await import("html2canvas")).default;
        const canvas = await html2canvas(timelineRef.current, {
            backgroundColor: "#FDFBF7",
            scale: 2,
            useCORS: true,
        });
        const link = document.createElement("a");
        link.download = `focusforge-plan-${new Date().toISOString().split("T")[0]}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
    }

    function copyText() {
        const text = [
            `✦ FocusForge Plan — ${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}`,
            "",
            ...plan.blocks.map(
                (b) => `${b.time} — ${b.task} (${b.duration})\n${b.notes ? `   📝 ${b.notes}` : ""}`
            ),
            "",
            `💡 ${plan.motivation}`,
        ].join("\n");
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    const incompleteBlocks = plan.blocks.filter((_, i) => !completed.has(i));

    return (
        <div className="space-y-4 animate-slide-up">
            {/* Actions bar */}
            <div className="flex flex-wrap items-center gap-2">
                <button
                    onClick={() => onRecalibrate(incompleteBlocks)}
                    disabled={recalibrating}
                    className="btn-secondary gap-2 py-2 text-xs"
                >
                    {recalibrating ? (
                        <span className="w-3 h-3 border-2 border-stone-400 border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <RefreshCw size={13} />
                    )}
                    ⚡ Recalibrate My Plan
                </button>
                <button onClick={downloadPNG} className="btn-secondary gap-2 py-2 text-xs">
                    <Download size={13} />
                    Download PNG
                </button>
                <button onClick={copyText} className="btn-secondary gap-2 py-2 text-xs">
                    {copied ? <CheckCircle2 size={13} className="text-sage-500" /> : <Copy size={13} />}
                    {copied ? "Copied!" : "Copy Text"}
                </button>
                <button
                    onClick={onExportNotion}
                    disabled={notionExporting}
                    className="btn-secondary gap-2 py-2 text-xs"
                >
                    <ExternalLink size={13} />
                    {notionExporting ? "Exporting…" : "Send to Notion"}
                </button>
            </div>

            {/* Timeline */}
            <div
                ref={timelineRef}
                className="bg-beige-50 rounded-2xl border border-stone-100 p-6 space-y-4"
            >
                <div className="flex items-center justify-between mb-2">
                    <h2 className="font-display text-base font-bold text-ink-900">
                        Today&apos;s Execution Plan
                    </h2>
                    <span className="text-xs text-stone-400">
                        {new Date().toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                        })}
                    </span>
                </div>

                {plan.blocks.map((block, i) => (
                    <div
                        key={i}
                        className={clsx(
                            "flex items-start gap-4 p-4 rounded-xl border transition-all duration-200",
                            completed.has(i)
                                ? "bg-stone-50 border-stone-100 opacity-60"
                                : "bg-white border-stone-100 hover:shadow-sm"
                        )}
                    >
                        {/* Timeline line + dot */}
                        <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                            <div
                                className={clsx(
                                    "w-2.5 h-2.5 rounded-full shrink-0 transition-colors",
                                    completed.has(i) ? "bg-stone-300" : priorityColors[block.priority] || "bg-stone-300"
                                )}
                            />
                            {i < plan.blocks.length - 1 && (
                                <div className="w-px h-8 bg-stone-100" />
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="text-xs font-mono text-stone-400 shrink-0">{block.time}</span>
                                <span
                                    className={clsx(
                                        "tag border text-xs",
                                        priorityBadge[block.priority] || "bg-stone-50 text-stone-400 border-stone-200"
                                    )}
                                >
                                    {block.priority}
                                </span>
                                <span className="text-xs text-stone-400">{block.duration}</span>
                            </div>
                            <p
                                className={clsx(
                                    "text-sm font-semibold text-ink-900",
                                    completed.has(i) && "line-through text-stone-400"
                                )}
                            >
                                {block.task}
                            </p>
                            {block.notes && (
                                <p className="text-xs text-stone-400 mt-1 leading-relaxed">{block.notes}</p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                            {!completed.has(i) && (
                                <button
                                    onClick={() => onStartFocus(block)}
                                    className="p-1.5 rounded-lg bg-sage-50 hover:bg-sage-100 text-sage-600 transition-colors"
                                    title="Enter focus mode"
                                >
                                    <Play size={13} />
                                </button>
                            )}
                            <button
                                onClick={() => toggleComplete(i)}
                                className={clsx(
                                    "p-1.5 rounded-lg transition-colors",
                                    completed.has(i)
                                        ? "bg-sage-100 text-sage-600"
                                        : "bg-stone-50 hover:bg-stone-100 text-stone-400"
                                )}
                                title={completed.has(i) ? "Mark incomplete" : "Mark complete"}
                            >
                                <CheckCircle2 size={13} />
                            </button>
                        </div>
                    </div>
                ))}

                {/* Motivation line */}
                <div className="pt-4 border-t border-stone-100 text-center">
                    <p className="text-xs text-stone-400 italic">💡 &ldquo;{plan.motivation}&rdquo;</p>
                </div>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-sage-400 rounded-full transition-all duration-500"
                        style={{ width: `${(completed.size / plan.blocks.length) * 100}%` }}
                    />
                </div>
                <span className="text-xs text-stone-400 shrink-0">
                    {completed.size}/{plan.blocks.length} done
                </span>
            </div>
        </div>
    );
}
