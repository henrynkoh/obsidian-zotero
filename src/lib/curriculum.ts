export type SessionType = "lecture" | "workshop" | "lab" | "review";

export interface Session {
  time: string;
  title: string;
  type: SessionType;
  objective: string;
  output: string;
}

export interface DayPlan {
  day: number;
  slug: string;
  focus: string;
  startupScenario: string;
  videoAnchors: string[];
  keyOutcomes: string[];
  sessions: Session[];
  homework: string[];
}

export interface CohortProfile {
  name: string;
  location: string;
  duration: string;
  participantCount: string;
  targetSegments: string[];
}

/** Anchor: Zotero 7 × Obsidian × AI knowledge workflow (Korean walkthrough). */
export const sourceVideo = {
  title:
    "Knowledge management for researchers: Zotero 7 × Obsidian × AI (latest guide)",
  url: "https://www.youtube.com/watch?v=ufPpKEQ6YIc",
  themes: [
    "Zotero 7 holds canonical metadata and PDFs; Better BibTeX supplies stable citation keys for every downstream tool.",
    "Obsidian is the thinking surface: literature notes, templates, and visual continuity for highlights.",
    "Pandoc bridges Markdown to live references and to Word; Zotero finishes citation style in the document.",
    "AI (e.g. NotebookLM / Gemini) works best on exported, structured notes—not on a messy downloads folder.",
  ],
};

export const cohortProfile: CohortProfile = {
  name: "Seattle Knowledge Workflow Week",
  location: "Greater Seattle Area (in-person or hybrid cohort)",
  duration: "1 week (Mon–Sun) with daily working sessions",
  participantCount:
    "Small selected startups (≈6–10 companies, 2–3 people each)",
  targetSegments: [
    "Technical founders and research-heavy product leads (ML, biotech, devtools)",
    "Teams writing investor updates, memos, or papers that must cite sources accurately",
    "Groups ready to install desktop tools (Zotero, Obsidian) and follow a repeatable pipeline",
  ],
};

export const deliveryPrinciples = [
  "One source of truth for metadata: Zotero owns items and PDFs; Obsidian links and interprets.",
  "Stable citation keys (Better BibTeX) are the contract between Zotero, Obsidian, Pandoc, and Word.",
  "Ship artifacts daily—a working library, a template, a note with real highlights, a draft export.",
  "AI comes after structure: export clean Markdown/PDF from Obsidian, then ground models on your corpus.",
  "When Word is the deliverable, use Pandoc for structure and Zotero for final style refresh (APA, etc.).",
];

export const weekCurriculum: DayPlan[] = [
  {
    day: 1,
    slug: "zotero-foundation",
    focus:
      "Day 1 — Zotero 7 + Connector: build the canonical paper library (metadata + PDFs)",
    startupScenario:
      "Each team stands up Zotero 7 and captures 10+ real items (papers, reports, standards) their product depends on—no ‘demo only’ PDFs.",
    videoAnchors: ["≈00:10 Zotero 7 install & role", "≈04:14 Zotero Connector capture"],
    keyOutcomes: [
      "Install Zotero 7 and sign into sync (or agree on a local-only policy for sensitive work).",
      "Use the browser Connector to import metadata and PDFs in one click from real sources.",
      "Organize collections that mirror how the startup thinks (product area, competitive intel, methods).",
    ],
    sessions: [
      {
        time: "09:00–09:45",
        title: "Kickoff: why startups need a reference library, not a bookmark graveyard",
        type: "lecture",
        objective:
          "Connect the video’s researcher workflow to startup deliverables: memos, specs, diligence—always with retrievable sources.",
        output:
          "Team picks one ‘north star’ output for the week (e.g. competitive landscape memo, methods appendix, grant section).",
      },
      {
        time: "10:00–12:00",
        title: "Workshop: install Zotero 7 and first-pass library hygiene",
        type: "workshop",
        objective:
          "Install Zotero 7 on each machine. Create collections, test drag-drop PDFs, resolve duplicates, and attach missing metadata.",
        output:
          "Shared screenshot or checklist: version numbers, sync status, and naming convention for collections.",
      },
      {
        time: "13:00–15:30",
        title: "Lab: Zotero Connector in the wild",
        type: "lab",
        objective:
          "Install the Connector for the cohort’s browsers. Capture items from publisher pages, arXiv, and at least one awkward site; fix broken metadata manually.",
        output:
          "Minimum 10 curated items per team with PDFs attached where licensing allows.",
      },
      {
        time: "15:45–17:00",
        title: "Review: library QA and privacy boundaries",
        type: "review",
        objective:
          "Discuss what must stay offline vs cloud sync; agree on handling confidential PDFs and shared group libraries if applicable.",
        output:
          "One-page team policy: sync on/off, who owns the library, and backup cadence.",
      },
    ],
    homework: [
      "Add 5 more high-signal items tied to your north star deliverable.",
      "Skim the video through the Connector segment (≈04:14) and note one capture failure to debug on day 2.",
    ],
  },
  {
    day: 2,
    slug: "files-and-bibtex",
    focus:
      "Day 2 — File routing + Better BibTeX: predictable paths and citation keys",
    startupScenario:
      "Teams configure linked-file habits (ZotFile / Zutilo / Move) and Better BibTeX so every item has a stable key for Obsidian and Pandoc.",
    videoAnchors: ["≈13:39 file management plugins", "≈15:43 Better BibTeX"],
    keyOutcomes: [
      "Route PDFs to a dedicated folder structure the whole team can reason about.",
      "Generate and freeze citation key patterns (authoryear, pinning keys for critical sources).",
      "Export a .bib snippet and confirm keys match what you expect in text.",
    ],
    sessions: [
      {
        time: "09:00–10:15",
        title: "Lecture: citation keys as API between tools",
        type: "lecture",
        objective:
          "Explain why [@key] in Markdown must map unambiguously to Zotero items; preview Obsidian and Pandoc consumption.",
        output:
          "Whiteboard diagram: Zotero → BibTeX → Obsidian/Pandoc → Word.",
      },
      {
        time: "10:30–12:30",
        title: "Workshop: ZotFile / Zutilo / Move — consistent attachments",
        type: "workshop",
        objective:
          "Install and configure chosen helper(s). Rename/move existing attachments; verify paths survive restart.",
        output:
          "Documented folder root + naming pattern + ‘what we do when a PDF is embargoed’.",
      },
      {
        time: "13:30–16:00",
        title: "Lab: Better BibTeX install, key strategy, and export",
        type: "lab",
        objective:
          "Install Better BibTeX. Set key generation rules, pin keys for must-cite sources, export auto-updating .bib to a known path.",
        output:
          "Exported bibliography file committed to a team-accessible location (with secrets redacted).",
      },
      {
        time: "16:15–17:00",
        title: "Review: key collisions and rename drills",
        type: "review",
        objective:
          "Run through renaming an item and ensuring downstream keys update safely.",
        output:
          "Short runbook: ‘How we change a key without breaking notes’ (3 bullets).",
      },
    ],
    homework: [
      "Pin keys for your top 10 references.",
      "Watch the Better BibTeX segment (≈15:43) and list one question for office hours.",
    ],
  },
  {
    day: 3,
    slug: "obsidian-bridge",
    focus:
      "Day 3 — Obsidian + Zotero Integration: literature notes, templates, highlight colors",
    startupScenario:
      "Each team creates an Obsidian vault, connects Zotero, and imports structured literature notes with highlights and images matching Zotero colors.",
    videoAnchors: [
      "≈19:07 Obsidian + Zotero Integration",
      "≈22:04 templates",
      "≈27:31 CSS snippets",
    ],
    keyOutcomes: [
      "Install Obsidian and the Zotero Integration community plugin with working authentication.",
      "Author a template that pulls title, authors, abstract, and annotations into a readable note.",
      "Apply CSS so highlight colors in Obsidian match Zotero for faster visual scanning.",
    ],
    sessions: [
      {
        time: "09:00–10:00",
        title: "Lecture: literature notes vs permanent notes for product teams",
        type: "lecture",
        objective:
          "Map Zotero items to one literature note each, then link to project MOCs (maps of content) for roadmap and competitive intel.",
        output:
          "Folder layout sketch: `literature/`, `projects/`, `templates/`.",
      },
      {
        time: "10:15–12:30",
        title: "Workshop: Zotero Integration configuration",
        type: "workshop",
        objective:
          "Pair-install the plugin, test import from Zotero selection, and troubleshoot PDF path issues using day 2’s file routing.",
        output:
          "At least three literature notes generated from real items with annotations pulled in.",
      },
      {
        time: "13:30–15:45",
        title: "Lab: templates + CSS snippets for parity with Zotero",
        type: "lab",
        objective:
          "Customize the import template (metadata blocks, abstract, highlights, images). Add CSS for highlight classes to match Zotero colors.",
        output:
          "Checked-in template + CSS snippet files in the vault (or shared zip for the cohort).",
      },
      {
        time: "16:00–17:00",
        title: "Review: readability and team norms",
        type: "review",
        objective:
          "Agree on frontmatter fields, tag vocabulary, and when to split oversized PDF notes.",
        output:
          "Vault README: 10 lines max on naming and tags.",
      },
    ],
    homework: [
      "Create literature notes for all pinned-key sources from day 2.",
      "Re-watch the template walkthrough (≈22:04) and adjust one field you got wrong on first import.",
    ],
  },
  {
    day: 4,
    slug: "cite-and-link",
    focus:
      "Day 4 — Pandoc reference panel + block links: write with live bibliography and linked evidence",
    startupScenario:
      "Teams write in Obsidian using [@citationKey] syntax, see a live reference list, and wire block links between claims and evidence chunks.",
    videoAnchors: ["≈32:11 Pandoc reference list", "≈36:39 block links"],
    keyOutcomes: [
      "Configure Pandoc integration so inline citations render a reference list beside the draft.",
      "Use block references to point from a product hypothesis note to a specific quote or figure in a literature note.",
      "Produce a short memo section that is fully traceable to sources.",
    ],
    sessions: [
      {
        time: "09:00–10:00",
        title: "Lecture: evidence-first writing for founders",
        type: "lecture",
        objective:
          "Contrast opinion-only memos with citation-backed sections investors and partners trust.",
        output:
          "Each team drafts a claim→evidence table for one slide or paragraph.",
      },
      {
        time: "10:15–12:30",
        title: "Workshop: Pandoc Reference List / citation preview setup",
        type: "workshop",
        objective:
          "Follow the video pattern: [@key] entries, live bibliography panel, correct .bib path from day 2. Debug missing keys as a group.",
        output:
          "Working preview on a shared demo note with at least 5 citations.",
      },
      {
        time: "13:30–16:00",
        title: "Lab: block links between notes",
        type: "lab",
        objective:
          "Create block IDs for highlights or figures; link from a ‘strategy’ note to precise evidence; verify graph view shows the spine.",
        output:
          "One cross-linked mini-graph: hypothesis → two literature notes → methods detail.",
      },
      {
        time: "16:15–17:00",
        title: "Review: citation QA checklist",
        type: "review",
        objective:
          "Peer review: every numeric claim has a bracket or footnote path to a source.",
        output:
          "Redlines captured as tasks in the team’s tracker.",
      },
    ],
    homework: [
      "Draft 300–500 words of your north star deliverable body in Obsidian with citations.",
      "Optional: watch block link segment (≈36:39) and add one new link you missed in-session.",
    ],
  },
  {
    day: 5,
    slug: "ai-with-sources",
    focus:
      "Day 5 — NotebookLM / Gemini: grounded summaries and drafts from structured exports",
    startupScenario:
      "Teams export Obsidian content (Markdown and/or PDF) and use AI to summarize, compare sources, and outline next experiments—without treating chat as a citation oracle.",
    videoAnchors: ["≈41:04 AI segment", "≈42:28 PDF export → AI"],
    keyOutcomes: [
      "Produce a clean export suitable for upload (no stray comments or secrets).",
      "Run a grounded Q&A on the corpus with explicit ‘unknown if not in sources’ behavior.",
      "Draft a one-page outline (memo, FAQ, or spec section) with human-verified citations.",
    ],
    sessions: [
      {
        time: "09:00–10:00",
        title: "Lecture: AI after structure—why order matters",
        type: "lecture",
        objective:
          "Discuss hallucination risk, licensing, and why Zotero + Obsidian reduce ‘prompt garbage in’.",
        output:
          "Team rules: what never gets pasted into cloud tools; what must stay local-only.",
      },
      {
        time: "10:15–12:30",
        title: "Workshop: export pipelines (PDF / Markdown bundles)",
        type: "workshop",
        objective:
          "Export selected notes or vault sections; redact customer names; verify figures render.",
        output:
          "Versioned export checklist the cohort can reuse.",
      },
      {
        time: "13:30–16:00",
        title: "Lab: NotebookLM and/or Gemini projects",
        type: "lab",
        objective:
          "Upload the corpus; ask for section summaries, comparison tables, and ‘what did we not read yet?’ prompts.",
        output:
          "AI-generated outline plus a human-edited paragraph with Zotero-backed citations added manually.",
      },
      {
        time: "16:15–17:00",
        title: "Review: responsible use sign-off",
        type: "review",
        objective:
          "Each startup states data residency constraints and chooses an approved workflow.",
        output:
          "Signed addendum to day 1 privacy one-pager (AI tools allowed / forbidden).",
      },
    ],
    homework: [
      "Iterate the outline into a rough full draft in Obsidian; mark every stat for citation.",
      "List three questions the model answered poorly—fix with better source notes, not longer prompts.",
    ],
  },
  {
    day: 6,
    slug: "word-and-styles",
    focus:
      "Day 6 — Pandoc + Lua to Word, then Zotero Refresh for journal-ready styles",
    startupScenario:
      "Teams convert Markdown drafts to .docx with Pandoc (and optional Lua filters), open in Word, and run Zotero Refresh so APA or venue styles apply consistently.",
    videoAnchors: ["≈46:30 Word export intro", "≈48:06 Pandoc & Lua", "≈52:42 Zotero Refresh"],
    keyOutcomes: [
      "Run a repeatable Pandoc command (or script) from Markdown + bibliography to .docx.",
      "Understand when a Lua filter is needed for edge cases your team hits.",
      "Use Zotero’s Word plugin to refresh citations and switch styles without hand-editing hundreds of fields.",
    ],
    sessions: [
      {
        time: "09:00–10:15",
        title: "Lecture: Markdown remains source; Word is a print target",
        type: "lecture",
        objective:
          "Explain separation of concerns: Obsidian for thinking, Pandoc for structure, Zotero for citation formatting.",
        output:
          "Decision: single source branch for Markdown in git vs export-only—team agrees.",
      },
      {
        time: "10:30–12:30",
        title: "Workshop: Pandoc command recipes",
        type: "workshop",
        objective:
          "Install Pandoc locally; convert a cited lesson note to .docx; embed bibliography via --citeproc or Zotero workflow per your stack.",
        output:
          "Makefile or npm script with the exact flags documented in README.",
      },
      {
        time: "13:30–16:00",
        title: "Lab: Lua filter touch-and-go + Word handoff",
        type: "lab",
        objective:
          "Try one filter scenario from the video (e.g. custom divs); open .docx in Word; insert bibliography if using plugin workflow; run Refresh.",
        output:
          "A .docx that round-trips edits without breaking citation fields.",
      },
      {
        time: "16:15–17:00",
        title: "Review: style gallery and journal targets",
        type: "review",
        objective:
          "Pick APA or a venue CSL; confirm bibliography matches expectations; log gaps for post-week follow-up.",
        output:
          "Style sheet choice recorded per team.",
      },
    ],
    homework: [
      "Produce a near-final .docx of the north star deliverable.",
      "Watch Zotero Refresh segment (≈52:42) if Refresh misbehaved—capture error text for day 7 clinic.",
    ],
  },
  {
    day: 7,
    slug: "capstone-seattle",
    focus:
      "Day 7 — Capstone demos, troubleshooting clinic, and operating playbook",
    startupScenario:
      "Each startup presents an end-to-end artifact: Zotero → Obsidian → citations → optional AI assist → Word with refreshed styles—plus a one-page ops guide for new hires.",
    videoAnchors: ["Full video review as needed"],
    keyOutcomes: [
      "Demonstrate the full pipeline live or with recorded backup in case of projector issues.",
      "Capture failure modes and fixes specific to the team’s stack.",
      "Leave with a maintenance calendar (sync, exports, key rotation, library review).",
    ],
    sessions: [
      {
        time: "09:00–10:00",
        title: "Clinic: Pandoc, plugin, and path issues",
        type: "workshop",
        objective:
          "Rotate through breakout stations (Zotero keys, Obsidian sync, Pandoc flags, Word plugin).",
        output:
          "Ticket list with owners for anything not closed by noon.",
      },
      {
        time: "10:15–12:30",
        title: "Capstone demos (startup teams)",
        type: "lab",
        objective:
          "10–12 minutes each: show library, a literature note, linked evidence, AI outline (if used), and Word output.",
        output:
          "Peer feedback using a simple rubric: traceability, repeatability, clarity for a new teammate.",
      },
      {
        time: "13:30–15:00",
        title: "Playbook writing sprint",
        type: "workshop",
        objective:
          "Consolidate install links, export commands, and policies into a single onboarding doc.",
        output:
          "`KNOWLEDGE_WORKFLOW.md` (or PDF) per team, ≤3 pages.",
      },
      {
        time: "15:15–16:30",
        title: "Review: commitments and Seattle follow-ups",
        type: "review",
        objective:
          "Schedule monthly library hygiene; optional rotating office hours with facilitators; local study groups.",
        output:
          "Shared calendar invites + communication channel decision (Slack/Discord/etc.).",
      },
      {
        time: "16:30–17:00",
        title: "Closing circle",
        type: "review",
        objective:
          "One word retro per company; celebrate artifacts shipped in a single week.",
        output:
          "Group photo / screenshot archive (opt-in).",
      },
    ],
    homework: [
      "Internally onboard one colleague who missed the week using only the playbook—note gaps.",
      "Optional: present a 5-minute version at a Seattle founder or research meetup within 30 days.",
    ],
  },
];

export function getDayPlan(slug: string): DayPlan | undefined {
  return weekCurriculum.find((plan) => plan.slug === slug);
}
