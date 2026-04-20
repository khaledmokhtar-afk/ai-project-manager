"use client";

import { motion } from "framer-motion";
import type { Phase, TimelineItem } from "@/lib/types";
import { formatDays } from "@/lib/utils";

const PHASE_COLORS = [
  "from-brand-500 to-brand-400",
  "from-accent-500 to-accent-400",
  "from-fuchsia-500 to-pink-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
];

export function GanttChart({
  phases,
  timeline,
  totalDays,
}: {
  phases: Phase[];
  timeline: TimelineItem[];
  totalDays: number;
}) {
  const days = Math.max(totalDays, 1);
  const phaseColor = new Map(phases.map((p, i) => [p.id, PHASE_COLORS[i % PHASE_COLORS.length]]));

  const gridCols = Math.min(Math.max(Math.ceil(days / 7), 4), 12);

  return (
    <div className="card p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        {phases.map((p, i) => (
          <div key={p.id} className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${PHASE_COLORS[i % PHASE_COLORS.length]}`}
            />
            <span className="text-xs text-ink-300">{p.name}</span>
          </div>
        ))}
      </div>

      <div
        className="relative border-t border-white/5 pt-3 grid"
        style={{
          gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: gridCols }).map((_, i) => (
          <div
            key={i}
            className="text-[10px] text-ink-500 border-l border-white/5 px-2 py-1 tabular-nums"
          >
            w{i + 1}
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {timeline.map((t, i) => {
          const left = (t.startDay / days) * 100;
          const width = Math.max((t.durationDays / days) * 100, 2);
          const color = phaseColor.get(t.phaseId) || PHASE_COLORS[0];
          return (
            <div key={t.id} className="relative h-10 rounded-lg bg-white/[0.02]">
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: `${width}%`, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ left: `${left}%` }}
                className={`absolute top-1 bottom-1 rounded-md bg-gradient-to-r ${color} shadow-glow flex items-center px-3`}
              >
                <span className="text-[11px] font-medium text-white/95 truncate">
                  {t.name}
                </span>
              </motion.div>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-ink-500 tabular-nums">
                {formatDays(t.durationDays)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
