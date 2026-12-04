/**
 * "More" page utility functions.
 *
 * The handful of "more" pages are loaded in parallel once per session and
 * cached as a promise so concurrent callers share a single load.
 */

import {
  fileNameFromPath,
  frontmatterToString,
  parseFrontmatter,
} from '@/utils/frontmatter';

export interface MorePage {
  id: string;
  title: string;
  content: string;
  slug: string;
  editUrl?: string;
  lastUpdated?: string;
  lastUpdatedBy?: string;
  category?: string;
}

const moreFiles = import.meta.glob<string>(
  '@/constants/MarkdownFiles/more/*.md',
  { query: '?raw', import: 'default' },
);

let pagesPromise: Promise<MorePage[]> | null = null;

const loadPages = async (): Promise<MorePage[]> => {
  const pages = await Promise.all(
    Object.entries(moreFiles).map(
      async ([filePath, load]): Promise<MorePage | null> => {
        try {
          const { frontmatter, content } = parseFrontmatter(await load());
          const id = fileNameFromPath(filePath);
          return {
            id,
            title: frontmatterToString(frontmatter.title, 'Untitled'),
            content,
            slug: frontmatterToString(frontmatter.slug, id),
            category: frontmatterToString(
              frontmatter.category,
              'Uncategorized',
            ),
          };
        } catch (error) {
          console.error(`Error processing ${filePath}:`, error);
          return null;
        }
      },
    ),
  );

  return pages
    .filter((page): page is MorePage => page !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
};

/**
 * All "more" pages, sorted by title. Cached for the session.
 */
export const fetchMorePages = async (): Promise<MorePage[]> => {
  if (!pagesPromise) {
    pagesPromise = loadPages().catch((error) => {
      console.error('Error fetching more pages:', error);
      pagesPromise = null;
      return [];
    });
  }
  // Return a copy so callers can sort/mutate without touching the cache.
  return [...(await pagesPromise)];
};

/**
 * Get a single "more" page by its slug.
 */
export const getMorePageBySlug = async (
  slug: string,
): Promise<MorePage | null> =>
  (await fetchMorePages()).find((page) => page.slug === slug) ?? null;

/**
 * Group "more" pages by category. Includes an "All" bucket.
 */
export const getMorePagesByCategory = async (): Promise<
  Record<string, MorePage[]>
> => {
  const allPages = await fetchMorePages();
  const pagesByCategory: Record<string, MorePage[]> = { All: allPages };
  for (const page of allPages) {
    const category = page.category || 'Uncategorized';
    (pagesByCategory[category] ??= []).push(page);
  }
  return pagesByCategory;
};

/**
 * Default page slug (first page alphabetically).
 */
export const getDefaultMorePageSlug = async (): Promise<string | null> =>
  (await fetchMorePages())[0]?.slug ?? null;
