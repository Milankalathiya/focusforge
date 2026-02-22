"use client";

import { useState, useEffect } from "react";
import { Calendar, X, ChevronDown, Loader2 } from "lucide-react";

interface CalendarEvent {
    id: string;
    summary: string;
    start: string;
    end: string;
}

interface CalendarConnectProps {
    events: CalendarEvent[];
    onEventsChange: (events: CalendarEvent[]) => void;
}

export default function CalendarConnect({ events, onEventsChange }: CalendarConnectProps) {
    const [expanded, setExpanded] = useState(false);
    const [loading, setLoading] = useState(false);
    const [connected, setConnected] = useState(false);
    const [configured, setConfigured] = useState(true);

    // On mount: auto-check if already connected (token cookie exists)
    // and handle OAuth callback redirects
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("calendar_connected") === "true") {
            window.history.replaceState({}, "", window.location.pathname);
            fetchEvents();
        } else if (params.get("calendar_error")) {
            window.history.replaceState({}, "", window.location.pathname);
        } else {
            // Auto-check on every page load — if cookie exists, load events silently
            fetchEvents();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function fetchEvents() {
        setLoading(true);
        try {
            const res = await fetch("/api/calendar/events");
            if (res.status === 401) {
                setConnected(false);
                return;
            }
            if (res.status === 501) {
                setConfigured(false);
                return;
            }
            const data = await res.json();
            if (data.events) {
                onEventsChange(data.events);
                setConnected(true);
            }
        } catch {
            // silently fail
        } finally {
            setLoading(false);
        }
    }

    function removeEvent(id: string) {
        onEventsChange(events.filter((e) => e.id !== id));
    }

    // Google Calendar not configured in .env.local
    if (!configured) {
        return (
            <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-stone-300 bg-beige-50/50">
                <Calendar size={16} className="text-stone-400" />
                <div className="flex-1">
                    <p className="text-xs font-medium text-ink-700">Google Calendar</p>
                    <p className="text-xs text-stone-400">
                        Add{" "}
                        <code className="bg-stone-100 px-1 rounded text-xs">GOOGLE_CLIENT_ID</code> +{" "}
                        <code className="bg-stone-100 px-1 rounded text-xs">GOOGLE_CLIENT_SECRET</code>{" "}
                        to .env.local to enable
                    </p>
                </div>
            </div>
        );
    }

    // Not yet connected — show Connect button
    if (!connected && events.length === 0) {
        return (
            <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-stone-300 bg-beige-50/50">
                <Calendar size={16} className="text-stone-400" />
                <div className="flex-1">
                    <p className="text-xs font-medium text-ink-700">Google Calendar</p>
                    <p className="text-xs text-stone-400">
                        Connect to auto-detect busy blocks and lock them into your plan
                    </p>
                </div>
                {loading ? (
                    <Loader2 size={14} className="text-stone-400 animate-spin" />
                ) : (
                    <a
                        href="/api/auth/google"
                        className="text-xs font-semibold text-sage-600 hover:text-sage-700 transition-colors whitespace-nowrap"
                    >
                        Connect →
                    </a>
                )}
            </div>
        );
    }

    // Connected — show events list
    return (
        <div className="rounded-xl border border-sage-200 bg-sage-50/40 overflow-hidden">
            <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-center gap-3 p-3 text-left"
            >
                <Calendar size={16} className="text-sage-500" />
                <div className="flex-1">
                    <p className="text-xs font-semibold text-ink-900">
                        {events.length} busy block{events.length !== 1 ? "s" : ""} from Google Calendar
                    </p>
                    <p className="text-xs text-stone-400">These times are locked in your plan</p>
                </div>
                <ChevronDown
                    size={14}
                    className={`text-stone-400 transition-transform ${expanded ? "rotate-180" : ""}`}
                />
            </button>

            {expanded && (
                <div className="border-t border-sage-100 divide-y divide-sage-100">
                    {events.map((event) => (
                        <div key={event.id} className="flex items-center gap-3 px-3 py-2">
                            <div className="flex-1">
                                <p className="text-xs font-medium text-ink-900">{event.summary}</p>
                                <p className="text-xs text-stone-400">
                                    {event.start} {event.end ? `– ${event.end}` : ""}
                                </p>
                            </div>
                            <button
                                onClick={() => removeEvent(event.id)}
                                className="text-stone-400 hover:text-red-400 transition-colors p-1"
                                aria-label="Remove this locked event"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
