import Link from "next/link";
import {
  cohortProfile,
  deliveryPrinciples,
  sourceVideo,
  weekCurriculum,
} from "@/lib/curriculum";
import { LandingSidebar, type NavItem } from "@/components/landing-sidebar";
import { conceptSections, facilitatorChecklist, hero } from "@/lib/playbook";
import { siteConfig } from "@/lib/site-config";
import { GitHubFab } from "@/components/github-fab";
import { PipelineVisual } from "@/components/pipeline-visual";

function dayTitle(focus: string) {
  return focus.replace(/^Day \d+ — /, "");
}

function buildNavItems(): NavItem[] {
  const days: NavItem[] = weekCurriculum.map((d) => {
    const title = dayTitle(d.focus);
    const short = title.length > 42 ? `${title.slice(0, 40)}…` : title;
    return {
      id: `day-${d.day}`,
      label: `Day ${d.day}: ${short}`,
      group: "7-day arc",
    };
  });

  return [
    { id: "overview", label: "Overview & hero", group: "Start here" },
    { id: "pipeline-visual", label: "Visual pipeline", group: "Start here" },
    { id: "anchor-video", label: "Anchor walkthrough", group: "Start here" },
    { id: "features", label: "Pipeline pillars", group: "Start here" },
    {
      id: "concepts-intro",
      label: "Video chapters (intro)",
      group: "Chapters",
    },
    ...conceptSections.map((s) => ({
      id: s.id,
      label: s.title,
      group: "Chapters",
    })),
    { id: "cohort", label: "Cohort profile", group: "Program" },
    { id: "principles", label: "Delivery principles", group: "Program" },
    { id: "week", label: "Seven-day arc (overview)", group: "7-day arc" },
    ...days,
    {
      id: "facilitators",
      label: "Facilitation checklist",
      group: "Run the week",
    },
    { id: "resources", label: "Docs & repository", group: "Run the week" },
  ];
}

const featureCards = [
  {
    title: "Canonical library (Zotero)",
    body: "Items, PDFs, and metadata live here first—everything else is a view or a draft.",
    accent: "from-emerald-500/20 to-teal-500/10 ring-emerald-400/30",
    icon: (
      <span className="text-2xl" aria-hidden>
        📚
      </span>
    ),
  },
  {
    title: "Stable keys (Better BibTeX)",
    body: "Citation keys tie Zotero to Obsidian [@key], Pandoc, and Word without rename thrash.",
    accent: "from-cyan-500/20 to-blue-500/10 ring-cyan-400/30",
    icon: (
      <span className="text-2xl" aria-hidden>
        🔑
      </span>
    ),
  },
  {
    title: "Thinking surface (Obsidian)",
    body: "Literature notes, templates, and block links turn papers into connected evidence.",
    accent: "from-violet-500/20 to-fuchsia-500/10 ring-violet-400/30",
    icon: (
      <span className="text-2xl" aria-hidden>
        🧠
      </span>
    ),
  },
  {
    title: "Deliverable (Word + styles)",
    body: "Pandoc builds structure; Zotero Refresh finishes APA or venue styles in the document.",
    accent: "from-amber-500/20 to-orange-500/10 ring-amber-400/30",
    icon: (
      <span className="text-2xl" aria-hidden>
        📄
      </span>
    ),
  },
];

export default function Home() {
  const navItems = buildNavItems();

  return (
    <div className="min-h-screen md:pl-80">
      <LandingSidebar items={navItems} />

      <div className="relative min-w-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,rgba(16,185,129,0.12),transparent_50%),radial-gradient(ellipse_60%_40%_at_100%_20%,rgba(139,92,246,0.08),transparent),var(--background)] dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(ellipse_50%_35%_at_100%_15%,rgba(139,92,246,0.12),transparent),var(--background)]">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 shadow-sm shadow-emerald-950/20 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-400/90">
                {hero.eyebrow}
              </p>
              <p className="mt-1 bg-gradient-to-r from-white to-emerald-200/90 bg-clip-text text-xl font-bold tracking-tight text-transparent md:text-2xl">
                {hero.title}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={hero.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
              >
                Watch on YouTube
              </a>
              <a
                href={siteConfig.githubCurriculumTree}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10 sm:inline-flex"
              >
                Curriculum folder
              </a>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl space-y-16 px-4 py-10 pb-28 md:px-8 md:pb-32">
          <section
            id="overview"
            className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 p-1 shadow-2xl shadow-emerald-500/10"
          >
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-emerald-600 via-teal-600 to-slate-900 p-8 md:p-12">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-violet-500/25 blur-3xl"
                aria-hidden
              />
              <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100/90">
                {hero.videoLabel}
              </p>
              <h1 className="relative mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl md:leading-tight">
                {hero.title}
              </h1>
              <p className="relative mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/95 md:text-lg">
                {hero.subtitle}
              </p>
              <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100/80">
                    Cadence
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {cohortProfile.duration}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100/80">
                    Cohort
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {cohortProfile.participantCount}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100/80">
                    Output
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    End-to-end memo or spec with real citations
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="pipeline-visual" className="scroll-mt-28">
            <PipelineVisual />
          </section>

          <section
            id="anchor-video"
            className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-gradient-to-br from-slate-50 to-emerald-50/50 p-8 shadow-lg dark:from-slate-900 dark:to-emerald-950/40"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Anchor walkthrough
                </h2>
                <p className="mt-2 max-w-xl text-slate-600 dark:text-slate-300">
                  The cohort follows this video chapter by chapter. Facilitators use
                  the same vocabulary: Zotero as source of truth, Obsidian for
                  linked notes, Pandoc for export, AI only after structure.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {sourceVideo.themes.map((t) => (
                    <li key={t}>— {t}</li>
                  ))}
                </ul>
              </div>
              <a
                href={sourceVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-slate-900 px-8 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                Open on YouTube →
              </a>
            </div>
          </section>

          <section id="features" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Pipeline pillars
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                What teams practice daily—mapped to the video and the day-by-day
                schedule below.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featureCards.map((f) => (
                <div
                  key={f.title}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${f.accent} p-6 ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900/60`}
                >
                  <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl transition group-hover:opacity-80 dark:bg-white/10" />
                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/80 shadow-sm ring-1 ring-white/40 dark:bg-slate-800/90 dark:ring-white/10">
                      {f.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {f.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {f.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            <div
              id="concepts-intro"
              className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Video chapters → startup execution
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Each block is a sidebar anchor. Teams translate researcher
                language into investor memos, product specs, and diligence packs.
              </p>
            </div>

            {conceptSections.map((section, idx) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm transition hover:shadow-md"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  {section.subtitle}
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {section.title}
                </h3>
                <ul className="mt-5 grid gap-3">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className={`rounded-xl px-4 py-3 text-sm leading-relaxed transition ${
                        idx % 2 === 0
                          ? "border border-emerald-200/80 bg-emerald-50/90 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-50"
                          : "border border-slate-200/80 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100"
                      }`}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <section
            id="cohort"
            className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Cohort profile
            </h2>
            <dl className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50/80 p-5 dark:bg-slate-800/40">
                <dt className="text-xs font-bold uppercase text-slate-500">
                  Program
                </dt>
                <dd className="mt-2 font-medium text-slate-900 dark:text-slate-50">
                  {cohortProfile.name}
                </dd>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50/80 p-5 dark:bg-slate-800/40">
                <dt className="text-xs font-bold uppercase text-slate-500">
                  Location
                </dt>
                <dd className="mt-2 font-medium text-slate-900 dark:text-slate-50">
                  {cohortProfile.location}
                </dd>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50/80 p-5 dark:bg-slate-800/40">
                <dt className="text-xs font-bold uppercase text-slate-500">
                  Size
                </dt>
                <dd className="mt-2 font-medium text-slate-900 dark:text-slate-50">
                  {cohortProfile.participantCount}
                </dd>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-slate-50/80 p-5 md:col-span-2 dark:bg-slate-800/40">
                <dt className="text-xs font-bold uppercase text-slate-500">
                  Who it fits
                </dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {cohortProfile.targetSegments.map((s) => (
                      <li
                        key={s}
                        className="rounded-full bg-emerald-100/90 px-3 py-1 text-xs font-medium text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </section>

          <section
            id="principles"
            className="scroll-mt-28 rounded-3xl border border-emerald-200/60 bg-gradient-to-br from-emerald-50 to-cyan-50 p-8 dark:border-emerald-900/50 dark:from-emerald-950/40 dark:to-slate-900"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Delivery principles
            </h2>
            <ul className="mt-5 space-y-3">
              {deliveryPrinciples.map((p, i) => (
                <li
                  key={p}
                  className="flex gap-3 rounded-2xl border border-emerald-200/50 bg-white/70 px-4 py-3 text-sm text-slate-800 dark:border-emerald-800/50 dark:bg-slate-900/60 dark:text-slate-200"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="week" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Seven-day arc
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Each card links to timed sessions, video anchors, homework, and
                concrete outputs. Facilitators: every day ships an artifact.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {weekCurriculum.map((day) => (
                <div
                  key={day.slug}
                  id={`day-${day.day}`}
                  className="scroll-mt-28"
                >
                  <Link
                    href={`/days/${day.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-[var(--border)] bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-lg dark:from-slate-900 dark:to-slate-950"
                  >
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Day {day.day}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                      {dayTitle(day.focus)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {day.startupScenario}
                    </p>
                    <span className="mt-4 inline-flex items-center text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      Full day plan →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          <section
            id="facilitators"
            className="scroll-mt-28 rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50 p-8 dark:border-amber-900/50 dark:from-amber-950/30 dark:to-slate-900"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Facilitation checklist
            </h2>
            <ul className="mt-5 space-y-3">
              {facilitatorChecklist.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-2xl border border-amber-200/60 bg-white/80 px-4 py-3 text-sm text-slate-800 dark:border-amber-900/40 dark:bg-slate-900/50 dark:text-slate-200"
                >
                  <span className="text-amber-500" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="resources"
            className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Docs & repository
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Curriculum data lives in TypeScript; operators use docs below.
              Marketing copy for ads and email is versioned under{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm dark:bg-slate-800">
                marketing/
              </code>
              .
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a
                href={siteConfig.githubBlob("src/lib/curriculum.ts")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Week plan
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `src/lib/curriculum.ts`
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("src/lib/playbook.ts")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Chapters & checklist
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `src/lib/playbook.ts`
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("docs/QUICKSTART.md")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Quickstart
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `docs/QUICKSTART.md`
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("docs/MANUAL.md")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Manual
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `docs/MANUAL.md`
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("docs/TUTORIAL.md")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Tutorial
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `docs/TUTORIAL.md`
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("DEPLOY.md")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Vercel
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  `DEPLOY.md` — production hosting
                </p>
              </a>
              <a
                href={`${siteConfig.githubCurriculumTree}/marketing`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  Marketing
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  SNS, blogs, newsletter, email
                </p>
              </a>
              <a
                href={siteConfig.githubBlob("README.md")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-slate-50 p-5 transition hover:border-emerald-400/50 hover:bg-white dark:bg-slate-800/50 sm:col-span-2"
              >
                <p className="text-xs font-bold uppercase text-slate-500">
                  README
                </p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                  Overview, doc index, marketing table
                </p>
              </a>
            </div>
          </section>
        </main>

        <footer className="border-t border-[var(--border)] bg-[var(--card)]/80 px-4 py-10 text-center text-xs text-slate-500 dark:text-slate-400 md:px-8">
          <p>
            Curriculum aligned with the Zotero 7 × Obsidian × AI walkthrough.{" "}
            <a
              className="font-medium text-emerald-600 underline hover:text-emerald-500 dark:text-emerald-400"
              href={sourceVideo.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube
            </a>
          </p>
          <p className="mt-2">
            <a
              href={siteConfig.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-600 underline hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              {siteConfig.githubRepo}
            </a>
          </p>
        </footer>
      </div>

      <GitHubFab />
    </div>
  );
}
