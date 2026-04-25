"use client";

import type { ChapterAnalytics } from "@/lib/types";

interface EfficiencyCardProps {
  analytics: ChapterAnalytics[];
}

export default function EfficiencyCard({ analytics }: EfficiencyCardProps) {
  if (analytics.length === 0) {
    return (
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-cyber-neon-green mb-3">
          Efficiency Score
        </h2>
        <p className="text-cyber-text-dim text-sm">No data yet.</p>
      </div>
    );
  }

  const avgEfficiency =
    analytics.reduce((s, a) => s + a.efficiency, 0) / analytics.length;
  const best = analytics.reduce((a, b) =>
    a.efficiency > b.efficiency ? a : b
  );

  return (
    <div className="bg-cyber-card border border-cyber-border rounded-xl p-6 glow-green">
      <h2 className="text-lg font-bold text-cyber-neon-green mb-4">
        Efficiency Score
      </h2>
      <div className="text-center mb-4">
        <p className="text-4xl font-bold font-mono text-cyber-neon-green">
          {avgEfficiency.toFixed(2)}
        </p>
        <p className="text-xs text-cyber-text-dim mt-1">
          avg. questions / minute
        </p>
      </div>
      <div className="bg-cyber-bg/50 border border-cyber-border rounded-lg p-3">
        <p className="text-xs text-cyber-text-dim">Best chapter</p>
        <p className="text-cyber-text font-medium">{best.chapter_name}</p>
        <p className="text-sm text-cyber-neon-green font-mono">
          {best.efficiency.toFixed(2)} q/min
        </p>
      </div>
    </div>
  );
}
