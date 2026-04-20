"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Loader } from "@/components/Loader";
import { Overview } from "@/components/dashboard/Overview";
import { WBSTree } from "@/components/dashboard/WBSTree";
import { GanttChart } from "@/components/dashboard/GanttChart";
import { EffortChart } from "@/components/dashboard/EffortChart";
import { RiskTable } from "@/components/dashboard/RiskTable";
import { RiskMatrix } from "@/components/dashboard/RiskMatrix";
import { Back, Download, Refresh } from "@/components/icons";
import { usePlanStore } from "@/lib/store";
import { exportPlanToPdf } from "@/lib/pdf";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "wbs", label: "WBS" },
  { id: "timeline", label: "Timeline" },
  { id: "effort", label: "Effort" },
  { id: "risks", label: "Risks" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function DashboardPage() {
  const router = useRouter();
  const { input, plan, loading, error, setPlan, setLoading, setError } =
    usePlanStore();
  const [tab, setTab] = useState<TabId>("overview");

  useEffect(() => {
    if (!input && !plan && !loading) {
      router.replace("/");
    }
  }, [input, plan, loading, router]);

  async function regenerate() {
    if (!input) return;
    setError(null);
    setPlan(null);
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setPlan(data.plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function handleExport() {
    if (!input || !plan) return;
    await exportPlanToPdf(input, plan);
  }

  return (
    <main className="relative min-h-screen">
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-[500px] w-[700px] rounded-full opacity-25 blur-3xl bg-aurora"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-200 transition-colors"
            >
              <Back className="h-3.5 w-3.5" />
              New project
            </button>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              {input?.type || "Project"} Plan
            </h1>
            {input && (
              <p className="text-sm text-ink-500">
                {input.complexity[0].toUpperCase() + input.complexity.slice(1)} complexity
                {input.teamSize ? ` · ${input.teamSize} people` : ""}
                {input.timelineWeeks ? ` · target ${input.timelineWeeks}w` : ""}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="md"
              onClick={regenerate}
              disabled={loading || !input}
            >
              <Refresh className={cn("h-4 w-4", loading && "animate-spin")} />
              Regenerate
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleExport}
              disabled={!plan}
            >
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </header>

        {loading && <Loader />}

        {error && !loading && (
          <div className="card p-6 border-rose-500/30 bg-rose-500/5">
            <p className="text-sm text-rose-300 font-medium">{error}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-3"
              onClick={regenerate}
            >
              Try again
            </Button>
          </div>
        )}

        {plan && !loading && (
          <>
            <div className="mb-6 inline-flex items-center gap-1 p-1 rounded-xl glass">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "relative px-4 py-2 text-sm rounded-lg transition-colors",
                    tab === t.id ? "text-white" : "text-ink-400 hover:text-ink-100",
                  )}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-lg bg-white/10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
              >
                {tab === "overview" && <Overview plan={plan} />}
                {tab === "wbs" && <WBSTree wbs={plan.wbs} />}
                {tab === "timeline" && (
                  <GanttChart
                    phases={plan.phases}
                    timeline={plan.timeline}
                    totalDays={plan.totalDurationDays}
                  />
                )}
                {tab === "effort" && <EffortChart effort={plan.effort} />}
                {tab === "risks" && (
                  <div className="space-y-4">
                    <RiskMatrix risks={plan.risks} />
                    <RiskTable risks={plan.risks} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </main>
  );
}
