import type { Framework, EnergyMode, CalendarEvent } from "./types";

interface BuildPromptArgs {
    tasks: string;
    framework: Framework;
    energy: EnergyMode;
    calendarEvents?: CalendarEvent[];
    currentTime?: string;
    currentDate?: string;
    sleepDeadline?: string; // pre-computed: e.g. "10:00 PM"
}

const frameworkDescriptions: Record<Framework, string> = {
    time_blocking: "Time Blocking: assign specific dedicated time slots to each task",
    pomodoro: "Pomodoro Technique: 25-minute focused work sessions with 5-minute breaks",
    eisenhower: "Eisenhower Matrix: prioritise by urgent+important first, defer or drop the rest",
    eat_the_frog: "Eat The Frog: tackle the hardest, most-dreaded task first thing",
    ai_choose: "AI-selected optimal framework based on the tasks and energy level",
};

const energyInstructions: Record<EnergyMode, string> = {
    high: "User is HIGH ENERGY: prioritise the hardest task first, use longer deep-work blocks (90 min), minimal breaks.",
    medium: "User is MEDIUM ENERGY: balanced blocks (45-60 min), include 10-min breaks between blocks.",
    low: "User is LOW ENERGY: shorter blocks (25-30 min), start with easy wins, include more breaks.",
    burnt_out: "User is BURNT OUT: max 2 substantive blocks, focus on highest-priority item only, include light activity and reflection time.",
};

export function buildGeneratePrompt({
    tasks,
    framework,
    energy,
    calendarEvents = [],
    currentTime,
    currentDate,
    sleepDeadline,
}: BuildPromptArgs): { systemPrompt: string; userPrompt: string } {
    const now = currentTime || "Now";
    const date = currentDate || "Today";

    const sleepInfo = sleepDeadline
        ? `IDEAL SLEEP TIME: ${sleepDeadline}.`
        : "No specific sleep goal provided.";

    const calendarData = calendarEvents.length > 0
        ? "FIXED CALENDAR EVENTS (You MUST include these as blocks in the final JSON):\n" +
        calendarEvents.map((e) => `  - ${e.summary}: ${e.start}${e.end ? ` to ${e.end}` : ""}`).join("\n")
        : "No calendar events.";

    const systemPrompt = `You are an elite, proactive productivity strategist. You create smart, adaptive daily schedules starting from RIGHT NOW (${now}).

CORE LOGIC RULES:
1. INTEGRATE CALENDAR: Any 'FIXED CALENDAR EVENT' occurring after ${now} MUST be included in the JSON 'blocks' array. Label these clearly. Highlight them as high priority.
2. SLEEP CONFLICTS: If a FIXED CALENDAR EVENT (e.g., a 10-11 PM meeting) ends AFTER the IDEAL SLEEP TIME (${sleepDeadline}), the CALENDAR EVENT takes priority. You must include the event and then schedule sleep IMMEDIATELY after it. Acknowledge this trade-off in the 'motivation' field.
3. SMART WINDOWING: Do not schedule blocks before ${now}. If ${now} is already past the ${sleepDeadline}, focus only on essential winds-downs or ongoing fixed events.
4. HONESTY: Use the 'motivation' field to explain the plan's logic (e.g., "Starting late, so we're prioritizing your meeting before sleep").

Return ONLY valid JSON. No markdown. No chatter.`;

    const userPrompt = `Date: ${date}
Current Time: ${now}
Ideal Sleep: ${sleepDeadline || "Not specified"}

${calendarData}

User's Task Brain Dump:
${tasks}

Strategy: ${frameworkDescriptions[framework]}
Current Energy: ${energyInstructions[energy]}

Instructions for Output:
- Incorporate the Fixed Calendar Events into the sequence of blocks.
- Start at or slightly after ${now}.
- If ${now} is very late, keep the plan extremely lean (1-3 blocks max).
- Ensure the 'motivation' explains how we are handling the calendar vs sleep constraints.

JSON Structure:
{
  "motivation": "Proactive summary of the plan logic and constraints (max 25 words)",
  "blocks": [
    {
      "time": "HH:MM AM/PM",
      "task": "Task Name",
      "duration": "Duration (e.g., 45 min)",
      "notes": "Brief context or fixed event label",
      "priority": "high" | "medium" | "low"
    }
  ]
}`;

    return { systemPrompt, userPrompt };
}

export function buildRecalibratePrompt(
    currentTime: string,
    remainingTasks: string[],
    lockedEvents: CalendarEvent[]
): { systemPrompt: string; userPrompt: string } {
    const lockedLines = lockedEvents.length > 0
        ? "FIXED CALENDAR EVENTS:\n" +
        lockedEvents.map((e) => `  - ${e.summary}: ${e.start}${e.end ? ` to ${e.end}` : ""}`).join("\n")
        : "";

    const systemPrompt = `You are an elite productivity strategist. Rebuild a realistic schedule starting from ${currentTime}. Incorporate fixed events directly. Return valid JSON only.`;

    const userPrompt = `Recalibrate from: ${currentTime}
Tasks left: ${remainingTasks.join(", ")}
${lockedLines}

Rules:
- Include fixed events as blocks.
- Keep total blocks low (max 4).
- Explain the shift in 'motivation'.

JSON:
{
  "motivation": "string",
  "blocks": [
    {
      "time": "HH:MM AM/PM",
      "task": "string",
      "duration": "string",
      "notes": "string",
      "priority": "high"
    }
  ]
}`;

    return { systemPrompt, userPrompt };
}
