/**
 * Optional GitHub links for deployments. Override with `.env.local`:
 * NEXT_PUBLIC_GITHUB_REPO_URL, NEXT_PUBLIC_GITHUB_CURRICULUM_TREE_URL
 */
const repo =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ??
  "https://github.com/henrynkoh/obsidian-zotero";

export const siteConfig = {
  githubRepo: repo,
  githubCurriculumTree:
    process.env.NEXT_PUBLIC_GITHUB_CURRICULUM_TREE_URL ?? `${repo}/tree/main`,
  githubBlob: (relativePath: string) =>
    `${repo}/blob/main/${relativePath.replace(/^\//, "")}`,
} as const;
