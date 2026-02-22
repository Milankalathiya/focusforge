"use client";

interface BrainDumpInputProps {
    value: string;
    onChange: (v: string) => void;
    onGenerate: () => void;
    loading: boolean;
}

export default function BrainDumpInput({
    value,
    onChange,
    onGenerate,
    loading,
}: BrainDumpInputProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="label" htmlFor="brain-dump">
                    What&apos;s on your mind today?
                </label>
                <textarea
                    id="brain-dump"
                    rows={5}
                    className="input-field resize-none text-sm leading-relaxed"
                    placeholder={
                        "Finish report, reply to emails, study 2 hours, gym, call mom, review notes, read chapter 4, update portfolio..."
                    }
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={loading}
                />
                <p className="text-xs text-stone-400 mt-1.5">
                    Just dump it all — FocusForge will sort the chaos into a plan.
                </p>
            </div>

            <button
                onClick={onGenerate}
                disabled={loading || value.trim().length < 3}
                className="btn-primary w-full py-4 text-base"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-3">
                        <span className="inline-block w-5 h-5 border-2 border-beige-300 border-t-transparent rounded-full animate-spin" />
                        <span>Generating your plan…</span>
                    </span>
                ) : (
                    "✦ Generate My Focus Plan"
                )}
            </button>
        </div>
    );
}
