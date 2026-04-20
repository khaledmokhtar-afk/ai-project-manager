import { ProjectForm } from "@/components/form/ProjectForm";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full opacity-40 blur-3xl bg-aurora animate-float"
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-6 py-16 md:py-24">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-ink-300 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Powered by Claude Opus 4.7
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
            Turn any idea into a{" "}
            <span className="gradient-text">structured plan</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-ink-400 max-w-2xl mx-auto leading-relaxed">
            Describe your project — get an executive summary, phased roadmap,
            WBS, effort estimates, Gantt timeline, and risk register in seconds.
          </p>
        </header>

        <ProjectForm />

        <footer className="mt-10 text-center text-xs text-ink-500">
          Plans render instantly in a premium dashboard. Export to PDF anytime.
        </footer>
      </div>
    </main>
  );
}
