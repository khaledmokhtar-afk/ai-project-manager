"use client";

import { motion } from "framer-motion";
import type { Risk } from "@/lib/types";

const SEV: Record<Risk["impact"], string> = {
  low: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  high: "bg-rose-500/15 text-rose-300 border-rose-500/25",
};

function Badge({ level }: { level: Risk["impact"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${SEV[level]}`}
    >
      {level}
    </span>
  );
}

export function RiskTable({ risks }: { risks: Risk[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-wide text-ink-500 border-b border-white/5">
              <th className="px-5 py-3 w-12">#</th>
              <th className="px-5 py-3">Risk</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Impact</th>
              <th className="px-5 py-3">Likelihood</th>
              <th className="px-5 py-3">Mitigation</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r, i) => (
              <tr
                key={r.id}
                className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-5 py-4 text-ink-500 tabular-nums">{i + 1}</td>
                <td className="px-5 py-4 font-medium text-ink-100">{r.title}</td>
                <td className="px-5 py-4 text-ink-400">{r.category}</td>
                <td className="px-5 py-4">
                  <Badge level={r.impact} />
                </td>
                <td className="px-5 py-4">
                  <Badge level={r.likelihood} />
                </td>
                <td className="px-5 py-4 text-ink-300 max-w-md">
                  {r.mitigation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
