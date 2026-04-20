"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "@/components/icons";
import type { WBSNode } from "@/lib/types";
import { cn } from "@/lib/utils";

function rollupHours(node: WBSNode): number {
  if (typeof node.hours === "number") return node.hours;
  if (!node.children?.length) return 0;
  return node.children.reduce((sum, c) => sum + rollupHours(c), 0);
}

function countWorkPackages(node: WBSNode): number {
  if (!node.children?.length) return node.kind === "work_package" ? 1 : 1;
  return node.children.reduce((sum, c) => sum + countWorkPackages(c), 0);
}

const LEVEL_ACCENT = [
  "border-l-brand-400",
  "border-l-accent-400",
  "border-l-fuchsia-400",
  "border-l-emerald-400",
];

function Node({ node, depth }: { node: WBSNode; depth: number }) {
  const hasChildren = !!node.children?.length;
  const [open, setOpen] = useState(depth < 2);
  const isWorkPackage = node.kind === "work_package" || !hasChildren;
  const hours = rollupHours(node);
  const code = node.code || node.id;

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => hasChildren && setOpen((o) => !o)}
        className={cn(
          "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
          "hover:bg-white/[0.03]",
          depth > 0 && "border-l-2",
          depth > 0 && LEVEL_ACCENT[(depth - 1) % LEVEL_ACCENT.length],
        )}
        style={{ marginLeft: `${depth * 16}px` }}
      >
        {hasChildren ? (
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.18 }}
            className="text-ink-500 flex-none"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </motion.span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-accent-400/60 flex-none ml-[5px] mr-[5px]" />
        )}

        <span
          className={cn(
            "text-[10px] font-mono tabular-nums rounded-md px-1.5 py-0.5 flex-none",
            depth === 0
              ? "bg-brand-500/20 text-brand-200 border border-brand-500/30"
              : "bg-white/5 text-ink-400 border border-white/10",
          )}
        >
          {code}
        </span>

        <span
          className={cn(
            "flex-1 text-sm",
            depth === 0 ? "font-semibold text-ink-50" : "text-ink-100",
          )}
        >
          {node.name}
        </span>

        {isWorkPackage && (
          <span className="text-[9px] uppercase tracking-wide text-emerald-300/80 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5 flex-none">
            WP
          </span>
        )}

        {node.owner && (
          <span className="text-[10px] uppercase tracking-wide text-ink-500 flex-none">
            {node.owner}
          </span>
        )}

        {hours > 0 && (
          <span className="text-xs text-brand-300 tabular-nums flex-none font-medium">
            {hours}h
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {hasChildren && open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {node.children!.map((c) => (
              <Node key={c.id} node={c} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WBSTree({ wbs }: { wbs: WBSNode[] }) {
  const totalHours = wbs.reduce((s, n) => s + rollupHours(n), 0);
  const totalPackages = wbs.reduce((s, n) => s + countWorkPackages(n), 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-xs text-ink-400">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          PMBOK WBS
        </span>
        <span className="text-ink-500">·</span>
        <span>{wbs.length} deliverables</span>
        <span className="text-ink-600">·</span>
        <span>{totalPackages} work packages</span>
        <span className="text-ink-600">·</span>
        <span className="tabular-nums">{totalHours}h rollup</span>
      </div>

      <div className="card p-3 md:p-4 space-y-1">
        {wbs.map((n) => (
          <Node key={n.id} node={n} depth={0} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[10px] text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-[3px] bg-brand-400 rounded-sm" />
          Level 1
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-[3px] bg-accent-400 rounded-sm" />
          Level 2
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-[3px] bg-fuchsia-400 rounded-sm" />
          Level 3
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[8px] uppercase text-emerald-300/80">
            WP
          </span>
          Work package (leaf)
        </span>
      </div>
    </div>
  );
}
