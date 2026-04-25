"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { TestResult } from "@/lib/types";

const SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Biology"];

interface TestInputFormProps {
  onSubmit: (result: TestResult) => void;
}

export default function TestInputForm({ onSubmit }: TestInputFormProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    subject: "Physics",
    chapter_name: "",
    total_questions: "",
    correct: "",
    incorrect: "",
    time_spent: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result: TestResult = {
      subject: form.subject,
      chapter_name: form.chapter_name.trim(),
      total_questions: Number(form.total_questions),
      correct: Number(form.correct),
      incorrect: Number(form.incorrect),
      time_spent: Number(form.time_spent),
    };

    const { error } = await supabase.from("test_results").insert([result]);

    if (error) {
      console.error("Supabase insert error:", error);
      alert("Failed to save result. Check console for details.");
    } else {
      onSubmit(result);
      setForm({
        subject: "Physics",
        chapter_name: "",
        total_questions: "",
        correct: "",
        incorrect: "",
        time_spent: "",
      });
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-cyber-card border border-cyber-border rounded-xl p-6 glow-cyan"
    >
      <h2 className="text-lg font-bold text-cyber-neon-cyan mb-4">
        &#x25B6; Add Mock Test Result
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Subject
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Chapter Name
          </label>
          <input
            type="text"
            name="chapter_name"
            value={form.chapter_name}
            onChange={handleChange}
            required
            placeholder="e.g. Optics"
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text placeholder:text-cyber-text-dim/50 focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Total Questions
          </label>
          <input
            type="number"
            name="total_questions"
            value={form.total_questions}
            onChange={handleChange}
            required
            min={1}
            placeholder="30"
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text placeholder:text-cyber-text-dim/50 focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Correct
          </label>
          <input
            type="number"
            name="correct"
            value={form.correct}
            onChange={handleChange}
            required
            min={0}
            placeholder="20"
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text placeholder:text-cyber-text-dim/50 focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Incorrect
          </label>
          <input
            type="number"
            name="incorrect"
            value={form.incorrect}
            onChange={handleChange}
            required
            min={0}
            placeholder="5"
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text placeholder:text-cyber-text-dim/50 focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-cyber-text-dim mb-1">
            Time Spent (minutes)
          </label>
          <input
            type="number"
            name="time_spent"
            value={form.time_spent}
            onChange={handleChange}
            required
            min={1}
            placeholder="45"
            className="w-full bg-cyber-input border border-cyber-border rounded-lg px-3 py-2 text-cyber-text placeholder:text-cyber-text-dim/50 focus:outline-none focus:border-cyber-neon-cyan transition-colors"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full sm:w-auto px-6 py-2.5 bg-cyber-neon-cyan/10 border border-cyber-neon-cyan text-cyber-neon-cyan font-semibold rounded-lg hover:bg-cyber-neon-cyan/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Saving..." : "Submit Result"}
      </button>
    </form>
  );
}
