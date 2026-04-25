import type {
  TestResult,
  ChapterAnalytics,
  FocusPriority,
  ProgressPoint,
} from "./types";

export function calculateChapterAnalytics(
  results: TestResult[]
): ChapterAnalytics[] {
  const grouped = new Map<string, TestResult[]>();

  for (const r of results) {
    const key = `${r.subject}::${r.chapter_name}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(r);
  }

  const analytics: ChapterAnalytics[] = [];

  for (const [, items] of grouped) {
    const totalCorrect = items.reduce((s, r) => s + r.correct, 0);
    const totalQuestions = items.reduce((s, r) => s + r.total_questions, 0);
    const totalTime = items.reduce((s, r) => s + r.time_spent, 0);

    analytics.push({
      chapter_name: items[0].chapter_name,
      subject: items[0].subject,
      accuracy: totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0,
      efficiency: totalTime > 0 ? totalQuestions / totalTime : 0,
      total_attempts: items.length,
    });
  }

  return analytics.sort((a, b) => b.accuracy - a.accuracy);
}

export function calculateFocusPriorities(
  analytics: ChapterAnalytics[],
  topN = 3
): FocusPriority[] {
  const priorities: FocusPriority[] = analytics.map((a) => ({
    chapter_name: a.chapter_name,
    subject: a.subject,
    accuracy: a.accuracy,
    priority_score: (100 - a.accuracy) * a.total_attempts,
  }));

  return priorities
    .sort((a, b) => b.priority_score - a.priority_score)
    .slice(0, topN);
}

export function calculateProgressData(
  results: TestResult[]
): ProgressPoint[] {
  const sorted = [...results].sort(
    (a, b) =>
      new Date(a.created_at ?? 0).getTime() -
      new Date(b.created_at ?? 0).getTime()
  );

  const last10 = sorted.slice(-10);

  return last10.map((r) => ({
    date: new Date(r.created_at ?? Date.now()).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    }),
    accuracy:
      r.total_questions > 0 ? (r.correct / r.total_questions) * 100 : 0,
    efficiency: r.time_spent > 0 ? r.total_questions / r.time_spent : 0,
    subject: r.subject,
  }));
}
