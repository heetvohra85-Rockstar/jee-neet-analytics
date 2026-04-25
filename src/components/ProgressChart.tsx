"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ProgressPoint } from "@/lib/types";

interface ProgressChartProps {
  data: ProgressPoint[];
}

export default function ProgressChart({ data }: ProgressChartProps) {
  if (data.length === 0) {
    return (
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-cyber-neon-purple mb-3">
          Progress (Last 10 Tests)
        </h2>
        <p className="text-cyber-text-dim text-sm">
          No progress data to display yet.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-cyber-card border border-cyber-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-cyber-neon-purple mb-4">
        Progress (Last 10 Tests)
      </h2>
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
            <XAxis
              dataKey="date"
              stroke="#7a7a9e"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              yAxisId="accuracy"
              stroke="#7a7a9e"
              fontSize={12}
              tickLine={false}
              domain={[0, 100]}
              label={{
                value: "Accuracy %",
                angle: -90,
                position: "insideLeft",
                style: { fill: "#7a7a9e", fontSize: 11 },
              }}
            />
            <YAxis
              yAxisId="efficiency"
              orientation="right"
              stroke="#7a7a9e"
              fontSize={12}
              tickLine={false}
              label={{
                value: "Q/min",
                angle: 90,
                position: "insideRight",
                style: { fill: "#7a7a9e", fontSize: 11 },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#16163a",
                border: "1px solid #1e1e3f",
                borderRadius: "8px",
                color: "#e0e0ff",
                fontSize: 12,
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, color: "#7a7a9e" }}
            />
            <Line
              yAxisId="accuracy"
              type="monotone"
              dataKey="accuracy"
              stroke="#ff2d95"
              strokeWidth={2}
              dot={{ fill: "#ff2d95", r: 4 }}
              activeDot={{ r: 6, fill: "#ff2d95" }}
              name="Accuracy %"
            />
            <Line
              yAxisId="efficiency"
              type="monotone"
              dataKey="efficiency"
              stroke="#00f0ff"
              strokeWidth={2}
              dot={{ fill: "#00f0ff", r: 4 }}
              activeDot={{ r: 6, fill: "#00f0ff" }}
              name="Efficiency (q/min)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
