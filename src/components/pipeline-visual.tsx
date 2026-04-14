const steps = [
  {
    id: "zotero",
    label: "Zotero 7",
    sub: "Library & PDFs",
    gradient: "from-emerald-500 to-teal-600",
    ring: "ring-emerald-400/40",
  },
  {
    id: "bibtex",
    label: "Better BibTeX",
    sub: "Citation keys",
    gradient: "from-cyan-500 to-sky-600",
    ring: "ring-cyan-400/40",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    sub: "Notes & links",
    gradient: "from-violet-500 to-purple-600",
    ring: "ring-violet-400/40",
  },
  {
    id: "pandoc",
    label: "Pandoc",
    sub: "[@key] & refs",
    gradient: "from-fuchsia-500 to-pink-600",
    ring: "ring-fuchsia-400/35",
  },
  {
    id: "ai",
    label: "AI",
    sub: "Grounded export",
    gradient: "from-amber-500 to-orange-600",
    ring: "ring-amber-400/40",
  },
  {
    id: "word",
    label: "Word",
    sub: "Zotero Refresh",
    gradient: "from-rose-500 to-red-600",
    ring: "ring-rose-400/35",
  },
];

function Arrow() {
  return (
    <span
      className="hidden shrink-0 text-slate-400 md:inline dark:text-slate-600"
      aria-hidden
    >
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </span>
  );
}

export function PipelineVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-6 shadow-inner dark:from-slate-900 dark:via-slate-900/80 dark:to-emerald-950/30 md:p-8">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-48 w-48 rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/10 blur-3xl"
        aria-hidden
      />
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
          End-to-end flow
        </p>
        <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white md:text-xl">
          What you will wire together this week
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Hover each stage on desktop. The left sidebar jumps to written sections
          for every topic below.
        </p>

        <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 md:flex-wrap md:justify-center md:overflow-visible md:pb-0">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center gap-2">
              <div
                className={`snap-center shrink-0 rounded-2xl bg-gradient-to-br ${step.gradient} p-[1px] shadow-lg transition duration-300 hover:scale-[1.04] hover:shadow-xl`}
              >
                <div
                  className={`flex min-w-[132px] flex-col rounded-[15px] bg-white/95 px-4 py-3 ring-1 ${step.ring} dark:bg-slate-950/90`}
                >
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {step.label}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {step.sub}
                  </span>
                </div>
              </div>
              {i < steps.length - 1 ? <Arrow /> : null}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-500 md:text-left">
          Tip: on mobile, swipe the pipeline horizontally — it mirrors the video
          chapter order.
        </p>
      </div>
    </div>
  );
}
