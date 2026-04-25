import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const required = [
      "subject",
      "chapter_name",
      "total_questions",
      "correct",
      "incorrect",
      "time_spent",
    ];
    const missing = required.filter(
      (f) => body[f] === undefined || body[f] === null
    );

    if (missing.length > 0) {
      return Response.json(
        {
          success: false,
          error: `Missing required fields: ${missing.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const result = {
      subject: String(body.subject),
      chapter_name: String(body.chapter_name),
      total_questions: Number(body.total_questions),
      correct: Number(body.correct),
      incorrect: Number(body.incorrect),
      time_spent: Number(body.time_spent),
    };

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { data, error } = await supabase
      .from("test_results")
      .insert([result])
      .select()
      .single();

    if (error) {
      return Response.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return Response.json({ success: true, data });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
