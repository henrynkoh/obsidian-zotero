# Seattle Knowledge Workflow Week

Next.js site for a **one-week, facilitator-ready curriculum** for a small selected cohort of **Greater Seattle startups**. Content follows a full **Zotero 7 × Obsidian × AI** workflow: canonical references, Better BibTeX keys, literature notes with templates, Pandoc ([@key]) citations, block links, grounded AI on exports, and Word handoff with Zotero Refresh.

**Repository:** [github.com/henrynkoh/obsidian-zotero](https://github.com/henrynkoh/obsidian-zotero) (SSH: `git@github.com:henrynkoh/obsidian-zotero.git`)

**Anchor video:** [Zotero 7 × Obsidian × AI — knowledge management guide](https://www.youtube.com/watch?v=ufPpKEQ6YIc)

## What’s in the app

| Area | Path |
| --- | --- |
| Landing (overview, chapters, week grid) | `/` |
| Day detail pages | `/days/[daySlug]` (slugs in `src/lib/curriculum.ts`) |
| Curriculum data | `src/lib/curriculum.ts` |
| Playbook copy (landing sections) | `src/lib/playbook.ts` |
| Operator docs | `docs/` |
| Promo copy (SNS, blogs, email) | `marketing/` |

## Quick start

```bash
git clone git@github.com:henrynkoh/obsidian-zotero.git
cd obsidian-zotero
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The **home page** is the full interactive curriculum: scroll-spy **left sidebar** for every subsection, a **visual pipeline** (Zotero → Word), colorful feature cards, and a fixed **GitHub** button at the **bottom-right** linking to this repo.

## See it on Vercel (production URL)

This repo is ready for **[Vercel](https://vercel.com)** — Next.js is auto-detected.

1. Go to **[vercel.com/new](https://vercel.com/new)** → **Import** → select **`henrynkoh/obsidian-zotero`**.
2. Keep **root directory** `/` and deploy.

Your live site will look like the local app (`npm run dev`), served over HTTPS on a `*.vercel.app` domain (or your custom domain).

**Note:** If Vercel reports the **Hobby project limit** (200 projects), remove an old project or use another team/account—see [`DEPLOY.md`](DEPLOY.md).

## Quality checks

```bash
npm run lint
npm run build
```

## Documentation

| Doc | Purpose |
| --- | --- |
| [`docs/QUICKSTART.md`](docs/QUICKSTART.md) | Install, edit map, routes, deploy notes |
| [`docs/MANUAL.md`](docs/MANUAL.md) | Operators, architecture, QA checklist, triage |
| [`docs/TUTORIAL.md`](docs/TUTORIAL.md) | Step-by-step customization and deploy |
| [`DEPLOY.md`](DEPLOY.md) | Vercel import, CLI, limits, optional env vars |

## Deploying (e.g. Vercel)

Import this repo with **Root Directory** `/` (repository root). If you keep a copy inside another monorepo instead, set that project’s root to this folder name.

### Optional env vars

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | Root repo URL for footer and file links |
| `NEXT_PUBLIC_GITHUB_CURRICULUM_TREE_URL` | Tree URL for curriculum / marketing links in the UI |

## Marketing copy (paste-ready)

| Channel | File |
| --- | --- |
| Facebook / Meta ads | [`marketing/facebook.md`](marketing/facebook.md) |
| Instagram | [`marketing/instagram.md`](marketing/instagram.md) |
| Threads (longer) | [`marketing/threads.md`](marketing/threads.md) |
| Threads (ultra-short / A–B) | [`marketing/treads.md`](marketing/treads.md) |
| Blogger | [`marketing/blogger.md`](marketing/blogger.md) |
| WordPress | [`marketing/wordpress.md`](marketing/wordpress.md) |
| Naver Blog (KR) | [`marketing/naver-blog.md`](marketing/naver-blog.md) |
| Tistory (KR) | [`marketing/tistory.md`](marketing/tistory.md) |
| Newsletter | [`marketing/newsletter.md`](marketing/newsletter.md) |
| Email (ESP templates) | [`marketing/email.md`](marketing/email.md) |

## Forks

Override `NEXT_PUBLIC_GITHUB_REPO_URL` if you fork under a different account.
