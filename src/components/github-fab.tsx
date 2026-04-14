import { siteConfig } from "@/lib/site-config";

export function GitHubFab() {
  return (
    <a
      href={siteConfig.githubRepo}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 rounded-2xl border border-white/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_-8px_rgba(0,0,0,0.45),0_0_0_1px_rgba(16,185,129,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_48px_-8px_rgba(16,185,129,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 dark:from-slate-950 dark:via-slate-950 dark:to-emerald-950/80 md:bottom-7 md:right-7"
      aria-label="Open the repository on GitHub"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 transition group-hover:bg-emerald-500/20 group-hover:ring-emerald-400/40"
        aria-hidden
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.59 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z"
          />
        </svg>
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/90">
          Source
        </span>
        <span className="text-[15px]">GitHub</span>
      </span>
    </a>
  );
}
