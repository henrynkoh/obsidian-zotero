# Deploy on Vercel

This app is a standard **Next.js** project. Vercel detects it automatically—no custom build output is required.

## Option A — Import from GitHub (recommended)

1. Open **[vercel.com/new](https://vercel.com/new)** while logged into Vercel.
2. **Import** the repository **`henrynkoh/obsidian-zotero`** (GitHub).
3. Leave defaults:
   - **Framework preset:** Next.js  
   - **Root directory:** `./` (repository root)  
   - **Build command:** `next build` (auto)  
   - **Install command:** `npm install` (auto)
4. Click **Deploy**.

After the first deploy, every `git push` to `main` will trigger a new production deployment (unless you change Git integration settings).

### If you see “project limit” (Hobby)

Free Hobby accounts are limited to **200 projects per team**. If import fails with a limit error:

- Remove unused projects: **Vercel Dashboard → team → Settings** or delete stale projects from the project list, **or**
- Use another Vercel account/team, **or**
- Upgrade the plan if your organization requires it.

## Option B — Vercel CLI

From a clone of this repo:

```bash
npm install
vercel login          # once per machine
vercel link           # connect to a project (or create when under limit)
vercel --prod
```

Same **200-project** limit applies when creating a **new** project via CLI.

## Environment variables (optional)

Only if you fork the repo or change GitHub URLs in the UI:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | Override footer / “View on GitHub” URL |
| `NEXT_PUBLIC_GITHUB_CURRICULUM_TREE_URL` | Override tree link for docs/marketing |

No secrets are required for the public curriculum site.

## Verify locally (same as CI build)

```bash
npm ci
npm run build
npm run start
```

Open `http://localhost:3000` and confirm `/` and `/days/...` load.
