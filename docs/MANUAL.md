# Operations manual

## Purpose

This app serves two audiences:

1. **Cohort participants and facilitators** — public pages at `/` and `/days/...` describe the week, chapter ideas from the anchor video, and timed sessions with outputs.
2. **Operators** — maintain copy, run quality gates before deploy, and coordinate installs (Zotero, Obsidian, Pandoc, Word) with participants.

## Audience for this document

- Program lead and logistics
- Facilitators
- Content editors updating curriculum or marketing text

## Requirements

- Node.js 20.x (LTS) recommended
- npm 10+

Participant-facing tooling (not bundled in this repo): Zotero 7, browser Connector, Obsidian, Better BibTeX, Pandoc, Microsoft Word with Zotero plugin, optional AI tools (e.g. NotebookLM, Gemini) per team policy.

## Architecture

- **App Router:** `src/app/`
- **Curriculum data:** `src/lib/curriculum.ts` → consumed by `/` and `/days/[daySlug]`
- **Playbook (landing-only copy):** `src/lib/playbook.ts`
- **Static day routes:** `generateStaticParams` in `src/app/days/[daySlug]/page.tsx` builds one page per `weekCurriculum[].slug`

## Operating procedures

### A. Local dev server

```bash
npm install
npm run dev
```

### B. Edit the 7-day curriculum

1. Open `src/lib/curriculum.ts`.
2. Adjust `cohortProfile`, `sourceVideo`, `deliveryPrinciples`, or items in `weekCurriculum`.
3. Keep each `slug` **unique** and URL-safe (lowercase, hyphens). URLs are `/days/<slug>`.
4. When changing video anchors, keep timestamps approximate and consistent with facilitator notes.
5. Run `npm run lint` and `npm run build`.
6. Confirm the build log lists every `/days/...` path you expect.

### C. Edit landing narrative only

1. Update `src/lib/playbook.ts` for `conceptSections` and `facilitatorChecklist`.
2. Adjust `src/app/page.tsx` if you add/remove sections: `id` attributes must match sidebar nav in `buildNavItems()`.

### D. Change day page layout

Edit `src/app/days/[daySlug]/page.tsx`, then run lint and build.

## Quality gate checklist

- No TypeScript errors
- ESLint clean
- `npm run build` succeeds
- Home page: internal links to `/days/...` resolve
- Build output: all day slugs appear under `/days/[daySlug]`

## Incident triage

- **404 on a day:** `slug` in `curriculum.ts` does not match the URL, or stale build — rebuild.
- **Wrong video or title:** update `sourceVideo` in `curriculum.ts` (metadata and hero link).
- **Broken GitHub links:** set `NEXT_PUBLIC_GITHUB_REPO_URL` to your fork’s root URL.

## Maintenance cadence (suggested)

- After each cohort: refresh dates, cohort size, and homework examples in `curriculum.ts`.
- When Zotero / Obsidian / Pandoc versions shift: update facilitator checklist and `docs/TUTORIAL.md` prerequisites.
- Quarterly: review `marketing/` for platform limits (character counts, ad policies).
