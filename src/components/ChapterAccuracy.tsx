"use client";

import type { ChapterAnalytics } from "@/lib/types";

interface ChapterAccuracyProps {
  analytics: ChapterAnalytics[];
}

export default function ChapterAccuracy({ analytics }: ChapterAccuracyProps) {
  if (analytics.length === 0) {
    return (
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-cyber-neon-pink mb-3">
          Chapter Accuracy
        </h2>
        <p className="text-cyber-text-dim text-sm">
          No data yet. Add a test result to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-cyber-card border border-cyber-border rounded-xl p-6 glow-pink">
      <h2 className="text-lg font-bold text-cyber-neon-pink mb-4">
        Chapter Accuracy
      </h2>
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {analytics.map((a) => (
          <div key={`${a.subject}-${a.chapter_name}`}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-cyber-text truncate mr-2">
                {a.chapter_name}
                <span className="text-cyber-text-dim ml-1 text-xs">
                  ({a.subject})
                </span>
              </span>
              <span
                className={`font-mono font-semibold ${
                  a.accuracy >= 70
                    ? "text-cyber-neon-green"
                    : a.accuracy >= 40
                      ? "text-cyber-neon-yellow"
                      : "text-cyber-danger"
                }`}
              >
                {a.accuracy.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-cyber-bg rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  a.accuracy >= 70
                    ? "bg-cyber-neon-green"
                    : a.accuracy >= 40
                      ? "bg-cyber-neon-yellow"
                      : "bg-cyber-danger"
                }`}
                style={{ width: `${Math.min(a.accuracy, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
