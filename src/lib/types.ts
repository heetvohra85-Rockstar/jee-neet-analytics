export interface TestResult {
  id?: string;
  subject: string;
  chapter_name: string;
  total_questions: number;
  correct: number;
  incorrect: number;
  time_spent: number; // in minutes
  created_at?: string;
}

export interface ChapterAnalytics {
  chapter_name: string;
  subject: string;
  accuracy: number;
  efficiency: number; // questions per minute
  total_attempts: number;
}

export interface FocusPriority {
  chapter_name: string;
  subject: string;
  accuracy: number;
  priority_score: number;
}

export interface ProgressPoint {
  date: string;
  accuracy: number;
  efficiency: number;
  subject: string;
}
