"use client";

import { useState } from "react";
import BrainDumpInput from "@/components/BrainDumpInput";
import EnergySelector from "@/components/EnergySelector";
import FrameworkSelector from "@/components/FrameworkSelector";
import CalendarConnect from "@/components/CalendarConnect";
import PlanTimeline from "@/components/PlanTimeline";
import FocusMode from "@/components/FocusMode";
import type { EnergyMode, Framework, PlanBlock, CalendarEvent } from "@/lib/types";
import { format } from "date-fns";

export default function DashboardPage() {
    const [tasks, setTasks] = useState("");
    const [energy, setEnergy] = useState<EnergyMode>("medium");
    const [framework, setFramework] = useState<Framework>("time_blocking");
    const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);

    const [loading, setLoading] = useState(false);
    const [recalibrating, setRecalibrating] = useState(false);
    const [notionExporting, setNotionExporting] = useState(false);

    const [plan, setPlan] = useState<{ motivation: string; blocks: PlanBlock[] } | null>(null);
    const [planId, setPlanId] = useState<string | null>(null);
    const [focusBlock, setFocusBlock] = useState<PlanBlock | null>(null);
    const [error, setError] = useState("");
    const [notionUrl, setNotionUrl] = useState("");

    async function generatePlan() {
        setLoading(true);
        setError("");
        setNotionUrl("");
        try {
            const res = await fetch("/api/generate-plan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tasks,
                    framework,
                    energy,
                    calendarEvents,
                    currentTime: format(new Date(), "h:mm a"),
                    currentDate: format(new Date(), "EEEE, MMMM d"),
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to generate");
            setPlan(data.plan);
            setPlanId(data.planId);
            // Scroll to plan
            setTimeout(() => {
                document.getElementById("plan-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 200);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    async function recalibratePlan(incompleteBlocks: PlanBlock[]) {
        setRecalibrating(true);
        setError("");
        try {
            const currentTime = format(new Date(), "h:mm a");
            const res = await fetch("/api/recalibrate-plan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    planId,
                    currentTime,
                    remainingTasks: incompleteBlocks.map((b) => b.task),
                    lockedEvents: calendarEvents,
                }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to recalibrate");
            setPlan(data.plan);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Recalibration failed.");
        } finally {
            setRecalibrating(false);
        }
    }

    async function exportToNotion() {
        setNotionExporting(true);
        setError("");
        try {
            const today = format(new Date(), "MMMM d, yyyy");
            const res = await fetch("/api/notion-export", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ plan, pageTitle: `${today} — Execution Plan` }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Notion export failed");
            setNotionUrl(data.url);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Notion export failed.");
        } finally {
            setNotionExporting(false);
        }
    }

    const greeting = (() => {
        const h = new Date().getHours();
        if (h < 12) return "Good morning";
        if (h < 17) return "Good afternoon";
        return "Good evening";
    })();

    return (
        <>
            {/* Focus mode overlay */}
            {focusBlock && plan && (
                <FocusMode
                    block={focusBlock}
                    motivation={plan.motivation}
                    onClose={() => setFocusBlock(null)}
                />
            )}

            <div className="space-y-10">
                {/* Header */}
                <div className="animate-fade-in">
                    <h1 className="font-display text-3xl font-bold text-ink-900">
                        {greeting} ✦
                    </h1>
                    <p className="text-stone-400 text-sm mt-1">
                        What are we tackling today? Drop it all below.
                    </p>
                </div>

                {/* Input section */}
                <div className="grid md:grid-cols-5 gap-6">
                    {/* Brain dump — wider */}
                    <div className="md:col-span-3 card animate-slide-up" style={{ animationDelay: "0.05s" }}>
                        <BrainDumpInput
                            value={tasks}
                            onChange={setTasks}
                            onGenerate={generatePlan}
                            loading={loading}
                        />
                    </div>

                    {/* Options sidebar */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="card animate-slide-up" style={{ animationDelay: "0.1s" }}>
                            <EnergySelector value={energy} onChange={setEnergy} />
                        </div>
                        <div className="card animate-slide-up" style={{ animationDelay: "0.15s" }}>
                            <FrameworkSelector value={framework} onChange={setFramework} />
                        </div>
                        <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
                            <CalendarConnect events={calendarEvents} onEventsChange={setCalendarEvents} />
                        </div>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {/* Notion success */}
                {notionUrl && (
                    <div className="px-4 py-3 bg-sage-50 border border-sage-200 rounded-xl text-sage-700 text-sm flex items-center justify-between">
                        <span>✓ Plan sent to Notion!</span>
                        <a
                            href={notionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sage-600 font-semibold hover:text-sage-700 underline text-xs"
                        >
                            Open in Notion →
                        </a>
                    </div>
                )}

                {/* Plan output */}
                {plan && (
                    <div id="plan-section">
                        <PlanTimeline
                            plan={plan}
                            planId={planId}
                            onRecalibrate={recalibratePlan}
                            recalibrating={recalibrating}
                            onStartFocus={setFocusBlock}
                            onExportNotion={exportToNotion}
                            notionExporting={notionExporting}
                        />
                    </div>
                )}

                {/* Empty state hint */}
                {!plan && !loading && (
                    <div className="text-center py-16 animate-fade-in">
                        <div className="text-4xl mb-4">✦</div>
                        <p className="text-stone-400 text-sm max-w-xs mx-auto leading-relaxed">
                            Your structured day will appear here. Calm, achievable, and ready to execute.
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}
