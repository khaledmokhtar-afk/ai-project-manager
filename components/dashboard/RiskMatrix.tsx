"use client";

import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { Risk } from "@/lib/types";
import { cn } from "@/lib/utils";

const LEVEL_IDX: Record<Risk["impact"], number> = {
  low: 0,
  medium: 1,
  high: 2,
};

function zone(impact: number, likelihood: number): "low" | "medium" | "high" {
  const score = impact + likelihood;
  if (score >= 3) return "high";
  if (score >= 2) return "medium";
  return "low";
}

const ZONE_CLASS: Record<"low" | "medium" | "high", string> = {
  low: "bg-emerald-500/[0.07] border-emerald-500/20",
  medium: "bg-amber-500/[0.08] border-amber-500/25",
  high: "bg-rose-500/[0.09] border-rose-500/30",
};

export function RiskMatrix({ risks }: { risks: Risk[] }) {
  const grid: Risk[][][] = Array.from({ length: 3 }, () =>
    Array.from({ length: 3 }, () => []),
  );
  for (const r of risks) {
    const ii = LEVEL_IDX[r.impact];
    const li = LEVEL_IDX[r.likelihood];
    grid[2 - ii][li].push(r);
  }

  const byCategory = new Map<string, { count: number; score: number }>();
  for (const r of risks) {
    const current = byCategory.get(r.category) || { count: 0, score: 0 };
    const score = LEVEL_IDX[r.impact] + LEVEL_IDX[r.likelihood] + 1;
    byCategory.set(r.category, {
      count: current.count + 1,
      score: current.score + score,
    });
  }
  const radarData = Array.from(byCategory.entries()).map(([category, v]) => ({
    category,
    severity: v.score,
    count: v.count,
  }));

  return (
    <div className="grid lg:grid-cols-5 gap-4">
      <div className="card p-5 md:p-6 lg:col-span-3">
        <div className="flex items-baseline justify-between mb-5">
          <div>
            <p className="text-sm font-medium">Risk Matrix</p>
            <p className="text-[11px] text-ink-500 mt-0.5">
              Impact × Likelihood · {risks.length} risks
            </p>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500/60" /> Low
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500/60" /> Med
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500/60" /> High
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col justify-between py-1 text-[10px] uppercase tracking-wide text-ink-500">
            <span>High</span>
            <span>Med</span>
            <span>Low</span>
          </div>
          <div className="flex-1 grid grid-cols-3 gap-2">
            {grid.map((row, ri) =>
              row.map((cell, ci) => {
                const impact = 2 - ri;
                const likelihood = ci;
                const z = zone(impact, likelihood);
                return (
                  <motion.div
                    key={`${ri}-${ci}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: (ri * 3 + ci) * 0.03,
                      duration: 0.25,
                    }}
                    className={cn(
                      "rounded-lg border min-h-[96px] p-2.5",
                      ZONE_CLASS[z],
                    )}
                  >
                    {cell.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {cell.map((r) => (
                          <span
                            key={r.id}
                            title={`${r.title} — ${r.mitigation}`}
                            className="text-[10px] font-medium bg-white/10 border border-white/10 rounded-full px-2 py-0.5 text-ink-100 max-w-[160px] truncate"
                          >
                            {r.title}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10px] text-ink-600">—</span>
                    )}
                  </motion.div>
                );
              }),
            )}
          </div>
        </div>

        <div className="flex justify-between mt-3 ml-10 text-[10px] uppercase tracking-wide text-ink-500">
          <span>Low likelihood</span>
          <span>Medium</span>
          <span>High likelihood</span>
        </div>
      </div>

      <div className="card p-5 md:p-6 lg:col-span-2">
        <div className="mb-3">
          <p className="text-sm font-medium">Risk by Category</p>
          <p className="text-[11px] text-ink-500 mt-0.5">Aggregate severity</p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="75%">
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis
                dataKey="category"
                tick={{ fill: "#b6bdcb", fontSize: 11 }}
              />
              <PolarRadiusAxis
                tick={{ fill: "#636d83", fontSize: 9 }}
                stroke="rgba(255,255,255,0.08)"
              />
              <Radar
                name="Severity"
                dataKey="severity"
                stroke="#8f76ff"
                fill="#8f76ff"
                fillOpacity={0.35}
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(22,26,34,0.95)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  color: "#eef0f4",
                  fontSize: 12,
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
