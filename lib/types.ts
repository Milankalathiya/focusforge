export type EnergyMode = "high" | "medium" | "low" | "burnt_out";
export type Framework =
    | "time_blocking"
    | "pomodoro"
    | "eisenhower"
    | "eat_the_frog"
    | "ai_choose";

export interface PlanBlock {
    time: string;
    task: string;
    duration: string;
    notes: string;
    priority: "high" | "medium" | "low";
    completed?: boolean;
}

export interface Plan {
    id: string;
    user_id: string;
    created_at: string;
    tasks_input: string;
    framework: Framework;
    energy_state: EnergyMode;
    plan_json: { motivation: string; blocks: PlanBlock[] };
    calendar_events: CalendarEvent[] | null;
    recalibration_count: number;
    completion_pct: number;
}

export interface CalendarEvent {
    id: string;
    summary: string;
    start: string;
    end: string;
}
