/**
 * Author utility functions.
 *
 * Author files are imported lazily (one small chunk per file) and parsed at
 * most once per session: results are memoized as promises so concurrent
 * callers share a single load.
 */

import {
  fileNameFromPath,
  frontmatterToString,
  parseFrontmatter,
} from '@/utils/frontmatter';

export interface Author {
  slug: string;
  name: string;
  title: string;
  organization: string;
  description: string;
  avatar?: string;
  content: string;
}

export interface AuthorReference {
  name: string;
  description: string;
  slug: string;
  avatar?: string;
}

const authorFiles = import.meta.glob<string>(
  '@/constants/MarkdownFiles/authors/*.md',
  { query: '?raw', import: 'default' },
);

/** file name (without .md) -> lazy loader */
const authorLoaders = new Map(
  Object.entries(authorFiles).map(([path, load]) => [
    fileNameFromPath(path),
    load,
  ]),
);

const parseAuthor = (raw: string): Author => {
  const { frontmatter, content } = parseFrontmatter(raw);
  return {
    slug: frontmatterToString(frontmatter.slug),
    name: frontmatterToString(frontmatter.name),
    title: frontmatterToString(frontmatter.title),
    organization: frontmatterToString(frontmatter.organization),
    description: frontmatterToString(frontmatter.description),
    avatar: frontmatterToString(frontmatter.avatar),
    content,
  };
};

/** Per-file cache so a single author is parsed once, even before the full list loads. */
const singleAuthorCache = new Map<string, Promise<Author | null>>();

const loadAuthorFile = (fileName: string): Promise<Author | null> => {
  let cached = singleAuthorCache.get(fileName);
  if (!cached) {
    const load = authorLoaders.get(fileName);
    cached = load
      ? load()
          .then(parseAuthor)
          .catch((error) => {
            console.error(`Error processing author file ${fileName}:`, error);
            return null;
          })
      : Promise.resolve(null);
    singleAuthorCache.set(fileName, cached);
  }
  return cached;
};

let allAuthorsPromise: Promise<Author[]> | null = null;
let authorsBySlugPromise: Promise<Map<string, Author>> | null = null;

/**
 * All authors, sorted by name. Loaded in parallel and cached for the session.
 */
export const fetchAllAuthors = async (): Promise<Author[]> => {
  if (!allAuthorsPromise) {
    allAuthorsPromise = Promise.all(
      [...authorLoaders.keys()].map(loadAuthorFile),
    ).then((authors) =>
      authors
        .filter((author): author is Author => author !== null)
        .sort((a, b) => a.name.localeCompare(b.name)),
    );
  }
  // Return a copy so callers can sort/mutate without touching the cache.
  return [...(await allAuthorsPromise)];
};

/**
 * Map of author slug -> Author, built once from the cached author list.
 */
export const getAuthorsBySlug = (): Promise<Map<string, Author>> => {
  if (!authorsBySlugPromise) {
    authorsBySlugPromise = fetchAllAuthors().then(
      (authors) => new Map(authors.map((author) => [author.slug, author])),
    );
  }
  return authorsBySlugPromise;
};

/**
 * Get author by slug. Loads only that author's file when the file name
 * matches the slug (the common case); otherwise falls back to the full list.
 */
export const getAuthorBySlug = async (slug: string): Promise<Author | null> => {
  if (!authorsBySlugPromise && authorLoaders.has(slug)) {
    const author = await loadAuthorFile(slug);
    if (author?.slug === slug) return author;
  }
  return (await getAuthorsBySlug()).get(slug) ?? null;
};

const toReference = (author: Author): AuthorReference => ({
  name: author.name,
  description: author.description,
  slug: author.slug,
  avatar: author.avatar,
});

const legacyReference = (
  authorField: string,
  descriptionField: string | undefined,
): AuthorReference => ({
  name: authorField,
  description: descriptionField || 'Author at SugarLabs',
  slug: authorField.toLowerCase().replace(/\s+/g, '-'),
});

/** Slug referenced by an `author: "@/constants/.../authors/<slug>.md"` field. */
const authorSlugFromPath = (authorField: string): string =>
  fileNameFromPath(authorField);

/**
 * Synchronous variant for bulk resolution once the author map is loaded.
 */
export const resolveAuthorReference = (
  authorField: string | undefined,
  descriptionField: string | undefined,
  authorsBySlug: Map<string, Author>,
): AuthorReference | null => {
  if (!authorField) return null;
  if (authorField.includes('.md')) {
    const author = authorsBySlug.get(authorSlugFromPath(authorField));
    if (author) return toReference(author);
  }
  return legacyReference(authorField, descriptionField);
};

/**
 * Parse author reference from post frontmatter.
 * Supports both the old format (plain name) and the new format (file path).
 */
export const parseAuthorReference = async (
  authorField: string | undefined,
  descriptionField: string | undefined,
): Promise<AuthorReference | null> => {
  if (!authorField) return null;

  if (authorField.includes('.md')) {
    try {
      const author = await getAuthorBySlug(authorSlugFromPath(authorField));
      if (author) return toReference(author);
    } catch (error) {
      console.error('Error loading author from file:', error);
    }
  }

  return legacyReference(authorField, descriptionField);
};
