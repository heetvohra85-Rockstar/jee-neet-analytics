import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST() {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    return Response.json(
      { success: false, error: "GEMINI_API_KEY is not configured." },
      { status: 500 }
    );
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: results, error } = await supabase
      .from("test_results")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      return Response.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    if (!results || results.length === 0) {
      return Response.json(
        {
          success: false,
          error: "No test results found. Add some mock test data first.",
        },
        { status: 400 }
      );
    }

    const chapterStats = new Map<
      string,
      { correct: number; total: number; time: number; subject: string }
    >();

    for (const r of results) {
      const key = `${r.subject} - ${r.chapter_name}`;
      const existing = chapterStats.get(key) ?? {
        correct: 0,
        total: 0,
        time: 0,
        subject: r.subject,
      };
      existing.correct += r.correct;
      existing.total += r.total_questions;
      existing.time += r.time_spent;
      chapterStats.set(key, existing);
    }

    const summary = Array.from(chapterStats.entries())
      .map(([chapter, stats]) => {
        const accuracy =
          stats.total > 0
            ? ((stats.correct / stats.total) * 100).toFixed(1)
            : "0";
        return `- ${chapter}: Accuracy ${accuracy}%, ${stats.total} questions attempted in ${stats.time} mins`;
      })
      .join("\n");

    const prompt = `You are an expert JEE/NEET tutor and study planner.

Based on the following student performance data, create a detailed 4-hour study schedule for tomorrow.

PERFORMANCE DATA:
${summary}

INSTRUCTIONS:
1. Identify the weakest areas (lowest accuracy chapters).
2. Allocate more time to weak chapters.
3. Include short breaks (5 min every hour).
4. For each study block, specify:
   - Time slot (e.g., 9:00 AM - 10:00 AM)
   - Subject & Chapter
   - What to focus on (concepts, practice problems, revision)
   - Specific tips for improvement
5. Format the plan clearly with headers and bullet points.
6. End with 3 key motivational study tips.

Generate the study plan now:`;

    const genAI = new GoogleGenerativeAI(geminiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const plan = result.response.text();

    return Response.json({ success: true, plan });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json(
      { success: false, error: `Gemini API failed: ${message}` },
      { status: 500 }
    );
  }
}
