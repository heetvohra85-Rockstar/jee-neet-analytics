"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { TestResult } from "@/lib/types";
import {
  calculateChapterAnalytics,
  calculateFocusPriorities,
  calculateProgressData,
} from "@/lib/analytics";
import TestInputForm from "./TestInputForm";
import ChapterAccuracy from "./ChapterAccuracy";
import FocusPriorityCard from "./FocusPriorityCard";
import EfficiencyCard from "./EfficiencyCard";
import ProgressChart from "./ProgressChart";

export default function Dashboard() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchResults = useCallback(async () => {
    const { data, error } = await supabase
      .from("test_results")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch error:", error);
    } else {
      setResults(data ?? []);
    }
    setLoading(false);
  }, []);

  const didMount = useRef(false);
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      fetchResults();
    }
  }, [fetchResults]);

  const handleNewResult = () => {
    fetchResults();
  };

  const analytics = calculateChapterAnalytics(results);
  const priorities = calculateFocusPriorities(analytics);
  const progressData = calculateProgressData(results);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-cyber-neon-cyan text-glow-cyan text-lg animate-pulse">
          Loading analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          label="Total Tests"
          value={results.length.toString()}
          color="cyan"
        />
        <StatCard
          label="Chapters Covered"
          value={analytics.length.toString()}
          color="pink"
        />
        <StatCard
          label="Avg Accuracy"
          value={
            analytics.length > 0
              ? `${(analytics.reduce((s, a) => s + a.accuracy, 0) / analytics.length).toFixed(1)}%`
              : "—"
          }
          color="green"
        />
        <StatCard
          label="Focus Areas"
          value={priorities.length.toString()}
          color="yellow"
        />
      </div>

      {/* Input form */}
      <TestInputForm onSubmit={handleNewResult} />

      {/* Analytics grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChapterAccuracy analytics={analytics} />
        <EfficiencyCard analytics={analytics} />
        <FocusPriorityCard priorities={priorities} />
      </div>

      {/* Progress chart */}
      <ProgressChart data={progressData} />
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: "cyan" | "pink" | "green" | "yellow";
}) {
  const colorMap = {
    cyan: "text-cyber-neon-cyan border-cyber-neon-cyan/30",
    pink: "text-cyber-neon-pink border-cyber-neon-pink/30",
    green: "text-cyber-neon-green border-cyber-neon-green/30",
    yellow: "text-cyber-neon-yellow border-cyber-neon-yellow/30",
  };

  return (
    <div
      className={`bg-cyber-card border rounded-xl p-4 text-center ${colorMap[color]}`}
    >
      <p className="text-2xl sm:text-3xl font-bold font-mono">{value}</p>
      <p className="text-xs text-cyber-text-dim mt-1">{label}</p>
    </div>
  );
}
