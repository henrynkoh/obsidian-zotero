# Step-by-step tutorial

## Goal

Clone the monorepo (or this folder), customize **Seattle Knowledge Workflow Week** curriculum and landing copy, verify locally, and deploy.

**Anchor video:** [Zotero 7 × Obsidian × AI workflow](https://www.youtube.com/watch?v=ufPpKEQ6YIc)

## Step 1 — Install dependencies

```bash
git clone git@github.com:henrynkoh/obsidian-zotero.git
cd obsidian-zotero
npm install
```

## Step 2 — Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Confirm:

- Hero describes the Zotero → Obsidian → citations → AI → Word pipeline.
- “Seven-day arc” cards link to day pages.
- Sidebar anchors on desktop scroll to the correct sections.

## Step 3 — Understand the file map

| File | Role |
| --- | --- |
| `src/lib/curriculum.ts` | Cohort profile, `sourceVideo`, seven `DayPlan` objects with `videoAnchors` |
| `src/lib/playbook.ts` | Chapter sections and facilitator checklist for `/` |
| `src/app/page.tsx` | Landing UI and nav ids |
| `src/app/days/[daySlug]/page.tsx` | Day detail template |
| `src/app/layout.tsx` | Global metadata and fonts |
| `src/app/globals.css` | Theme variables |

## Step 4 — Edit curriculum content

1. Open `src/lib/curriculum.ts`.
2. Modify `weekCurriculum` entries: `focus`, `startupScenario`, `videoAnchors`, `keyOutcomes`, `sessions`, `homework`.
3. If you add a day, assign a new `day` number and a unique `slug`.
4. Visit `/days/<your-slug>` in the browser.

## Step 5 — Edit playbook sections

1. Open `src/lib/playbook.ts`.
2. Add or change items in `conceptSections` or `facilitatorChecklist`.
3. If you add a concept block with a new `id`, add a matching entry in `buildNavItems()` inside `src/app/page.tsx` so the sidebar stays in sync.

## Step 6 — Validate

```bash
npm run lint
npm run build
```

Read the build log: every curriculum slug should appear under the `/days/[daySlug]` route list.

## Step 7 — Deploy

Connect **this** repo to your host. Use **Root Directory** `/` unless the app lives as a subfolder in a monorepo.

## Step 8 — Use marketing assets

Open files under `marketing/` and paste into Facebook Ads Manager, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, newsletter tools, or your ESP for email.

## Curriculum spine (reference when editing)

The week follows the anchor video: **Zotero library + Connector → file routing + Better BibTeX → Obsidian integration + templates + CSS → Pandoc citations + block links → grounded AI exports → Pandoc/Lua to Word + Zotero Refresh → capstone.** Keep session outputs concrete (libraries, `.bib` files, literature notes, `.docx`, playbooks), not tool tourism.
