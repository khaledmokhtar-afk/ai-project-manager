"use client";

import { motion } from "framer-motion";
import type { ProjectPlan } from "@/lib/types";
import { formatDays, formatHours } from "@/lib/utils";

function countTasks(nodes: { children?: any[] }[]): number {
  let n = 0;
  for (const node of nodes) {
    n += 1;
    if (node.children?.length) n += countTasks(node.children);
  }
  return n;
}

export function Overview({ plan }: { plan: ProjectPlan }) {
  const stats = [
    { label: "Phases", value: plan.phases.length },
    { label: "Tasks", value: countTasks(plan.wbs) },
    { label: "Est. Effort", value: formatHours(plan.totalEstimateHours) },
    { label: "Duration", value: formatDays(plan.totalDurationDays) },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="card p-5"
          >
            <p className="text-xs text-ink-500 uppercase tracking-wide">
              {s.label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {s.value}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
        className="card p-6 md:p-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          <p className="text-xs uppercase tracking-wide text-ink-400">
            Executive Summary
          </p>
        </div>
        <p className="text-base md:text-lg text-ink-100 leading-relaxed">
          {plan.summary}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {plan.phases.map((p, i) => (
          <div key={p.id} className="card p-5">
            <div className="flex items-baseline justify-between mb-2">
              <p className="text-sm font-medium">{p.name}</p>
              <span className="text-[10px] text-ink-500 uppercase">
                {formatDays(p.durationDays)}
              </span>
            </div>
            <p className="text-xs text-ink-400 leading-relaxed mb-4">
              {p.goal}
            </p>
            <ul className="space-y-1.5">
              {p.milestones.map((m, j) => (
                <li
                  key={j}
                  className="text-xs text-ink-300 flex items-start gap-2"
                >
                  <span className="mt-1 h-1 w-1 rounded-full bg-accent-400 flex-none" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
