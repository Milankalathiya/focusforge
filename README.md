# FocusForge 🔥

**AI-powered productivity execution engine** — Turn your brain dump into a structured, beautiful daily plan in 10 seconds.

## Tech Stack
- **Frontend/Backend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS (custom design tokens)
- **Database + Auth**: Supabase
- **AI**: OpenAI GPT-4o (JSON mode)
- **Deployment**: Vercel

---

## Getting Started

### 1. Clone and install
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
```
Fill in your values (see below).

### 3. Set up Supabase Database

Run this SQL in your **Supabase project → SQL Editor**:

```sql
-- Plans table
CREATE TABLE plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  tasks_input TEXT,
  framework TEXT,
  energy_state TEXT,
  plan_json JSONB,
  calendar_events JSONB,
  recalibration_count INT DEFAULT 0,
  completion_pct NUMERIC DEFAULT 0
);

-- Row level security
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own plans" ON plans
  FOR ALL USING (auth.uid() = user_id);
```

> **Auth setup**: In Supabase dashboard → Authentication → Settings, you can disable email confirmation for development so users can log in immediately after signup.

### 4. Run the dev server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Supabase service role key |
| `OPENAI_API_KEY` | ✅ | OpenAI API key (GPT-4o) |
| `NEXT_PUBLIC_APP_URL` | ✅ | App URL (`http://localhost:3000` locally) |
| `NOTION_API_KEY` | ⬜ Optional | Notion integration token |
| `NOTION_DATABASE_ID` | ⬜ Optional | Notion database ID for exports |
| `GOOGLE_CLIENT_ID` | ⬜ Optional | For Google Calendar integration |
| `GOOGLE_CLIENT_SECRET` | ⬜ Optional | For Google Calendar integration |

---

## Features

| Feature | Description |
|---|---|
| 🧠 Brain Dump Input | Paste all your tasks, no matter how chaotic |
| ⚡ Energy Mode | High / Medium / Low / Burnt Out — affects AI block sizes |
| 🗓 Framework Selector | Time Blocking, Pomodoro, Eisenhower, Eat The Frog, or AI Choose |
| 📋 AI Plan Generation | GPT-4o generates a calm, structured daily plan |
| 🔄 Recalibration | Started late? One click rebuilds your plan from NOW |
| 🎯 Focus Mode | Full-screen timer with AI-suggested focus sounds |
| 📥 PNG Download | Download your plan as a beautiful infographic |
| 📋 Copy Text | Copy a plain-text version of your plan |
| 📓 Notion Export | Send your plan to Notion with one click (optional) |

---

## Deployment (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Add all environment variables in Vercel project settings
4. Deploy

---

## License
MIT
