"use client";

import type { FocusPriority } from "@/lib/types";

interface FocusPriorityCardProps {
  priorities: FocusPriority[];
}

export default function FocusPriorityCard({
  priorities,
}: FocusPriorityCardProps) {
  if (priorities.length === 0) {
    return (
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-cyber-neon-yellow mb-3">
          Focus Priority
        </h2>
        <p className="text-cyber-text-dim text-sm">
          Add more test results to see your focus areas.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-cyber-neon-yellow mb-4">
        &#x1F525; Focus Today
      </h2>
      <p className="text-cyber-text-dim text-xs mb-3">
        Top 3 chapters to prioritize based on lowest accuracy &amp; highest
        attempts
      </p>
      <div className="space-y-3">
        {priorities.map((p, i) => (
          <div
            key={`${p.subject}-${p.chapter_name}`}
            className="flex items-center gap-3 bg-cyber-bg/50 border border-cyber-border rounded-lg p-3"
          >
            <span className="text-2xl font-bold text-cyber-neon-yellow/60 font-mono">
              #{i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-cyber-text font-medium truncate">
                {p.chapter_name}
              </p>
              <p className="text-xs text-cyber-text-dim">{p.subject}</p>
            </div>
            <span className="text-cyber-danger font-mono text-sm font-semibold">
              {p.accuracy.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
