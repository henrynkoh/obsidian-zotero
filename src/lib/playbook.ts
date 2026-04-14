import { sourceVideo } from "./curriculum";

export const hero = {
  eyebrow: "Greater Seattle startups · 1 week · hands-on",
  title: "Knowledge Workflow Week",
  subtitle:
    "Execute the full Zotero 7 × Obsidian × AI pipeline: canonical references, literature notes with highlights, citation-backed writing, grounded AI drafts, and Word handoff with Zotero styles.",
  videoUrl: sourceVideo.url,
  videoLabel: sourceVideo.title,
};

export const conceptSections: {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
}[] = [
  {
    id: "zotero-prep",
    title: "Zotero 7 + Connector + plugins",
    subtitle: "Video §1 — library foundation",
    points: [
      "Install Zotero 7 and use the Connector so browser captures land as items with metadata and PDFs when available.",
      "Use helper plugins (ZotFile, Zutilo, or Move) to keep attachments in predictable folders your team can back up.",
      "Better BibTeX generates stable citation keys—the join key for Obsidian, Pandoc, and Word.",
    ],
  },
  {
    id: "obsidian-manage",
    title: "Obsidian as the reading and linking layer",
    subtitle: "Video §2 — literature notes",
    points: [
      "Zotero Integration pulls items into Obsidian with templates for title, authors, abstract, highlights, and images.",
      "CSS snippets can mirror Zotero highlight colors so your eyes read the same visual language in both apps.",
      "Treat each paper as a literature note first; link outward to product strategy and experiment notes.",
    ],
  },
  {
    id: "draft-workflow",
    title: "Research and drafting in Obsidian",
    subtitle: "Video §3 — cite + connect",
    points: [
      "Pandoc Reference List shows a live bibliography as you type [@citationKey] in Markdown.",
      "Block links connect a claim in one note to a precise highlight or figure in another—your evidence graph.",
    ],
  },
  {
    id: "ai-layer",
    title: "AI on top of structured exports",
    subtitle: "Video §4 — NotebookLM & Gemini",
    points: [
      "Export clean Obsidian notes (e.g. PDF/Markdown bundles) before uploading to AI tools—structure reduces nonsense.",
      "Use models for comparison, gap analysis, and outlining; keep humans on citation verification and numbers.",
      "Align with your security policy: not every corpus belongs in a cloud project.",
    ],
  },
  {
    id: "word-export",
    title: "Word as the styled deliverable",
    subtitle: "Video §5 — Pandoc + Zotero Refresh",
    points: [
      "Pandoc with optional Lua filters turns Markdown into .docx while preserving logical structure.",
      "Open in Word and use Zotero’s Refresh so citations and bibliographies match APA or venue CSL styles.",
    ],
  },
];

export const facilitatorChecklist: string[] = [
  "Pre-flight: confirm Zotero 7, Obsidian, Pandoc, and Word + Zotero plugin installs before day 1 afternoon.",
  "Keep the YouTube anchor timestamps visible—when someone stalls, jump to the matching chapter.",
  "Require real items and real startup memos—no toy PDFs after day 1.",
  "On day 4–5, enforce ‘cite first, AI second’ so teams do not skip Better BibTeX hygiene.",
  "Day 7 rubric: traceability > polish; reward repeatable scripts over one-off wizardry.",
];
