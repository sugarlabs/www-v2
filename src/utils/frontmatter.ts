/**
 * Shared frontmatter helpers for the markdown content in
 * src/constants/MarkdownFiles (posts, authors, "more" pages).
 */

export type Frontmatter = Record<string, string | string[]>;

/**
 * Split a markdown file into its frontmatter key/value pairs and body.
 */
export const parseFrontmatter = (
  content: string,
): {
  frontmatter: Frontmatter;
  content: string;
} => {
  const match = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/.exec(content);
  if (!match) return { frontmatter: {}, content };

  const [, frontmatterString, mainContent] = match;
  const frontmatter: Frontmatter = {};

  for (const line of frontmatterString.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    frontmatter[key] =
      key === 'tags' && value
        ? value.split(',').map((tag) => tag.trim())
        : value;
  }

  return { frontmatter, content: mainContent };
};

/**
 * Convert a frontmatter value to a trimmed string, with a fallback.
 */
export const frontmatterToString = (
  value: string | string[] | undefined,
  fallback = '',
): string =>
  Array.isArray(value) ? value.join(' ').trim() : value?.trim() || fallback;

/**
 * File name without directory and `.md` extension.
 */
export const fileNameFromPath = (filePath: string): string =>
  filePath.split('/').pop()?.replace(/\.md$/, '') || '';
