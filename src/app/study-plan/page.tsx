"use client";

import { useState } from "react";

export default function StudyPlanPage() {
  const [plan, setPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generatePlan = async () => {
    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const res = await fetch("/api/study-plan", { method: "POST" });
      const data = await res.json();

      if (!data.success) {
        setError(data.error);
      } else {
        setPlan(data.plan);
      }
    } catch {
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6 glow-pink">
        <h2 className="text-xl font-bold text-cyber-neon-pink text-glow-pink mb-2">
          AI Study Planner
        </h2>
        <p className="text-cyber-text-dim text-sm mb-5">
          Powered by Gemini AI — analyzes your weak areas and creates a
          personalised 4-hour study schedule for tomorrow.
        </p>
        <button
          onClick={generatePlan}
          disabled={loading}
          className="px-6 py-2.5 bg-cyber-neon-pink/10 border border-cyber-neon-pink text-cyber-neon-pink font-semibold rounded-lg hover:bg-cyber-neon-pink/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Generating..." : "Generate Study Plan"}
        </button>
      </div>

      {error && (
        <div className="bg-cyber-danger/10 border border-cyber-danger/30 rounded-xl p-4">
          <p className="text-cyber-danger text-sm">{error}</p>
        </div>
      )}

      {plan && (
        <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
          <h3 className="text-lg font-bold text-cyber-neon-cyan mb-4">
            Your Study Plan
          </h3>
          <div className="prose prose-invert max-w-none text-cyber-text text-sm leading-relaxed whitespace-pre-wrap">
            {plan}
          </div>
        </div>
      )}
    </div>
  );
}
