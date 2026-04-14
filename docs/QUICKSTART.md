# Quickstart

## 1) Install and run

```bash
git clone git@github.com:henrynkoh/obsidian-zotero.git
cd obsidian-zotero
npm install
npm run dev
```

Open `http://localhost:3000`.

## 2) Verify the build

```bash
npm run lint
npm run build
```

## 3) Where to edit content

| Goal | File |
| --- | --- |
| Cohort profile, 7-day schedule, sessions, video anchors | `src/lib/curriculum.ts` |
| Landing chapter blocks, facilitator checklist | `src/lib/playbook.ts` |
| Landing layout, navigation, week cards | `src/app/page.tsx` |
| Day page template | `src/app/days/[daySlug]/page.tsx` |
| Site title / metadata | `src/app/layout.tsx` |
| GitHub URLs for footer links | `src/lib/site-config.ts` (or `.env.local`) |

## 4) Routes to spot-check

- Overview: `/`
- Example days: `/days/zotero-foundation`, `/days/obsidian-bridge`, `/days/word-and-styles` (see all `slug` values in `weekCurriculum`)

## 5) Promo copy

Paste-ready ads and emails live under `marketing/` (Facebook, Instagram, Threads, blogs, newsletter, ESP).

## 6) Deploy

Set the host’s **Root Directory** to `/` (this repo’s root), unless you embedded the app inside a larger monorepo.

Optional env vars:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | Repo root for footer / blob links |
| `NEXT_PUBLIC_GITHUB_CURRICULUM_TREE_URL` | Tree URL for “curriculum folder” links |
