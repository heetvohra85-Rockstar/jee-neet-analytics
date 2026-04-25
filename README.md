# JEE/NEET Performance Analytics

A **Cyberpunk-themed** full-stack dashboard to track your JEE/NEET mock test performance, visualise progress, and get AI-generated study plans.

Built with **Next.js 16**, **Supabase**, **Tailwind CSS**, **Recharts**, and **Gemini AI**.

![Cyberpunk Theme](https://img.shields.io/badge/theme-cyberpunk-ff2d95?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-000?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-database-3ecf8e?style=for-the-badge&logo=supabase)

---

## Features

- **Mock Test Input** — Log Subject, Chapter, Questions, Correct/Incorrect, Time Spent
- **Chapter Accuracy** — Per-chapter accuracy rates with color-coded progress bars
- **Efficiency Score** — Questions-per-minute metrics across chapters
- **Focus Priority** — Top 3 chapters to study today (lowest accuracy × highest weightage)
- **Progress Charts** — Line graphs of accuracy & efficiency over the last 10 tests (Recharts)
- **AI Study Planner** — Gemini AI analyses weak areas and generates a 4-hour study schedule
- **n8n Webhook** — POST endpoint to send test results from Google Sheets, WhatsApp bots, etc.
- **Responsive** — Fully mobile-friendly cyberpunk dark-mode UI

---

## One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheetvohra85-Rockstar%2Fjee-neet-analytics&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,GEMINI_API_KEY&envDescription=Required%20API%20keys%20for%20Supabase%20and%20Gemini&project-name=jee-neet-analytics)

---

## Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/heetvohra85-Rockstar/jee-neet-analytics.git
cd jee-neet-analytics
npm install
```

### 2. Set Up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of [`supabase/schema.sql`](./supabase/schema.sql)
3. Go to **Settings → API** and copy your **Project URL** and **anon key**

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

| Variable                        | Required | Where to find it                                         |
| ------------------------------- | -------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Yes      | Supabase Dashboard → Settings → API → Project URL        |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes      | Supabase Dashboard → Settings → API → anon / public key  |
| `SUPABASE_SERVICE_ROLE_KEY`     | No       | Supabase Dashboard → Settings → API → service_role key   |
| `GEMINI_API_KEY`                | Yes      | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## n8n Webhook Integration

Send test results from any n8n workflow using the **HTTP Request** node:

| Setting   | Value                                         |
| --------- | --------------------------------------------- |
| Method    | `POST`                                        |
| URL       | `https://your-domain.vercel.app/api/webhook`  |
| Body Type | JSON                                          |

### Request Body

```json
{
  "subject": "Physics",
  "chapter_name": "Optics",
  "total_questions": 30,
  "correct": 22,
  "incorrect": 5,
  "time_spent": 45
}
```

### Success Response (`200`)

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "subject": "Physics",
    "chapter_name": "Optics",
    "total_questions": 30,
    "correct": 22,
    "incorrect": 5,
    "time_spent": 45,
    "created_at": "2025-01-01T00:00:00.000Z"
  }
}
```

### Error Response (`400`)

```json
{
  "success": false,
  "error": "Missing required fields: chapter_name, time_spent"
}
```

---

## Project Structure

```
jee-neet-analytics/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── webhook/route.ts      # n8n POST endpoint
│   │   │   └── study-plan/route.ts   # Gemini AI study plan
│   │   ├── study-plan/page.tsx       # AI Study Planner page
│   │   ├── layout.tsx                # Root layout with nav
│   │   ├── page.tsx                  # Dashboard home
│   │   └── globals.css               # Cyberpunk theme
│   ├── components/
│   │   ├── Dashboard.tsx             # Main dashboard orchestrator
│   │   ├── TestInputForm.tsx         # Mock test data entry
│   │   ├── ChapterAccuracy.tsx       # Per-chapter accuracy bars
│   │   ├── EfficiencyCard.tsx        # Questions/minute metrics
│   │   ├── FocusPriorityCard.tsx     # Top 3 focus chapters
│   │   └── ProgressChart.tsx         # Recharts line graphs
│   └── lib/
│       ├── supabase.ts               # Supabase client
│       ├── analytics.ts              # Analytics engine
│       └── types.ts                  # TypeScript interfaces
├── supabase/
│   └── schema.sql                    # Database schema
├── .env.example                      # Environment template
└── package.json
```

---

## Tech Stack

| Layer      | Technology           |
| ---------- | -------------------- |
| Framework  | Next.js 16 (App Router) |
| Database   | Supabase (PostgreSQL)   |
| Styling    | Tailwind CSS v4         |
| Charts     | Recharts                |
| AI         | Google Gemini 1.5 Flash |
| Deployment | Vercel                  |

---

## License

MIT
