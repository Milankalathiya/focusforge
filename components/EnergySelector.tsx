"use client";

import { Battery, BatteryLow, Zap, Minus } from "lucide-react";
import type { EnergyMode } from "@/lib/types";
import clsx from "clsx";

interface EnergySelectorProps {
    value: EnergyMode;
    onChange: (v: EnergyMode) => void;
}

const options: {
    value: EnergyMode;
    label: string;
    desc: string;
    icon: React.ElementType;
    color: string;
    active: string;
}[] = [
        {
            value: "high",
            label: "High Energy",
            desc: "Deep work first",
            icon: Zap,
            color: "text-amber-500",
            active: "border-amber-300 bg-amber-50",
        },
        {
            value: "medium",
            label: "Medium Energy",
            desc: "Balanced blocks",
            icon: Battery,
            color: "text-sage-500",
            active: "border-sage-300 bg-sage-50",
        },
        {
            value: "low",
            label: "Low Energy",
            desc: "Easy wins first",
            icon: BatteryLow,
            color: "text-blue-400",
            active: "border-blue-200 bg-blue-50",
        },
        {
            value: "burnt_out",
            label: "Burnt Out",
            desc: "Max 2 blocks",
            icon: Minus,
            color: "text-stone-400",
            active: "border-stone-300 bg-stone-50",
        },
    ];

export default function EnergySelector({ value, onChange }: EnergySelectorProps) {
    return (
        <div>
            <label className="label">Energy Level</label>
            <div className="grid grid-cols-2 gap-2">
                {options.map((opt) => (
                    <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChange(opt.value)}
                        className={clsx(
                            "flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left",
                            value === opt.value
                                ? opt.active + " shadow-sm"
                                : "border-stone-200 bg-beige-50 hover:border-stone-300"
                        )}
                    >
                        <opt.icon size={16} className={opt.color} />
                        <div>
                            <p className="text-xs font-semibold text-ink-900">{opt.label}</p>
                            <p className="text-xs text-stone-400">{opt.desc}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
