/**
 * Blog post utility functions.
 *
 * Each post body is its own lazily imported chunk. List pages use the
 * frontmatter index generated at build time (plugins/posts-index.ts), so they
 * never download post bodies; a post page loads only its own file.
 */

import {
  getAuthorsBySlug,
  parseAuthorReference,
  resolveAuthorReference,
  AuthorReference,
} from '@/utils/author-utils';
import {
  fileNameFromPath,
  frontmatterToString,
  parseFrontmatter,
  type Frontmatter,
} from '@/utils/frontmatter';
import postsIndex from 'virtual:posts-index';

export { parseFrontmatter, frontmatterToString };

export interface PostMetaData {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
  author: AuthorReference | null;
  tags: string[];
  image: string;
}

export interface Post extends PostMetaData {
  content: string;
}

const DEFAULT_IMAGE = '/assets/Images/SugarNewsLogo.webp';

const postFiles = import.meta.glob<string>(
  '@/constants/MarkdownFiles/posts/*.md',
  { query: '?raw', import: 'default' },
);

/** file name (without .md) -> lazy loader */
const postLoaders = new Map(
  Object.entries(postFiles).map(([path, load]) => [
    fileNameFromPath(path),
    load,
  ]),
);

const processImageUrl = (imageValue: string | string[] | undefined): string => {
  const imageUrl = frontmatterToString(imageValue, DEFAULT_IMAGE);
  if (imageUrl === DEFAULT_IMAGE || /^https?:\/\//.test(imageUrl)) {
    return imageUrl;
  }
  return '/' + imageUrl.replace(/^\/+/, '');
};

const toTags = (tags: string | string[] | undefined): string[] =>
  Array.isArray(tags) ? tags : tags ? [tags] : [];

const buildMetadata = (
  id: string,
  frontmatter: Frontmatter,
  author: AuthorReference | null,
): PostMetaData => ({
  id,
  title: frontmatterToString(frontmatter.title, 'Untitled'),
  excerpt: frontmatterToString(frontmatter.excerpt),
  category: frontmatterToString(frontmatter.category, 'UNCATEGORIZED'),
  date: frontmatterToString(frontmatter.date, 'No date'),
  slug: frontmatterToString(frontmatter.slug, id),
  author,
  tags: toTags(frontmatter.tags),
  image: processImageUrl(frontmatter.image),
});

const byDateDesc = (a: PostMetaData, b: PostMetaData): number =>
  (new Date(b.date).getTime() || 0) - (new Date(a.date).getTime() || 0);

let indexPromise: Promise<PostMetaData[]> | null = null;

/** Built from the frontmatter index generated at build time (no post bodies). */
const buildIndex = async (): Promise<PostMetaData[]> => {
  const authorsBySlug = await getAuthorsBySlug();
  return postsIndex
    .map(({ id, frontmatter }) =>
      buildMetadata(
        id,
        frontmatter,
        resolveAuthorReference(
          frontmatterToString(frontmatter.author),
          frontmatterToString(frontmatter.description),
          authorsBySlug,
        ),
      ),
    )
    .sort(byDateDesc);
};

/**
 * Metadata (no body) for all posts, newest first. Cached for the session.
 */
export const fetchMarkdownPostsMetadata = async (
  category?: string,
): Promise<PostMetaData[]> => {
  if (!indexPromise) {
    indexPromise = buildIndex().catch((error) => {
      console.error('Error fetching markdown posts metadata:', error);
      indexPromise = null;
      return [];
    });
  }
  const posts = await indexPromise;
  // Return a copy so callers can sort/mutate without touching the cache.
  return category
    ? posts.filter((post) => post.category === category)
    : [...posts];
};

const postCache = new Map<string, Promise<Post | null>>();

const loadPost = async (slug: string): Promise<Post | null> => {
  // Fast path: the file name usually equals the slug, so load just that file.
  const load = postLoaders.get(slug);
  if (load && !indexPromise) {
    try {
      const { frontmatter, content } = parseFrontmatter(await load());
      const author = await parseAuthorReference(
        frontmatterToString(frontmatter.author),
        frontmatterToString(frontmatter.description),
      );
      const meta = buildMetadata(slug, frontmatter, author);
      if (meta.slug === slug) return { ...meta, content };
    } catch (error) {
      console.error(`Error loading post file ${slug}:`, error);
    }
  }

  // Slow path: find the file through the (cached) metadata index.
  const target = (await fetchMarkdownPostsMetadata()).find(
    (post) => post.slug === slug,
  );
  const loader = target && postLoaders.get(target.id);
  if (!target || !loader) return null;

  const { content } = parseFrontmatter(await loader());
  return { ...target, content };
};

/**
 * Fetch a single post by slug with full content.
 */
export const fetchMarkdownPostBySlug = (slug: string): Promise<Post | null> => {
  let cached = postCache.get(slug);
  if (!cached) {
    cached = loadPost(slug).catch((error) => {
      console.error(`Error fetching post by slug ${slug}:`, error);
      postCache.delete(slug);
      return null;
    });
    postCache.set(slug, cached);
  }
  return cached;
};

/**
 * Get posts by author slug (metadata only).
 */
export const getPostsByAuthor = async (
  authorSlug: string,
): Promise<PostMetaData[]> =>
  (await fetchMarkdownPostsMetadata()).filter(
    (post) => post.author?.slug === authorSlug,
  );

/**
 * Number of posts per author slug, computed in one pass over the index.
 */
export const getPostCountsByAuthor = async (): Promise<
  Record<string, number>
> => {
  const counts: Record<string, number> = {};
  for (const post of await fetchMarkdownPostsMetadata()) {
    const slug = post.author?.slug;
    if (slug) counts[slug] = (counts[slug] ?? 0) + 1;
  }
  return counts;
};

/**
 * Get posts by tag, case-insensitive (metadata only).
 */
export const getPostsByTag = async (tag: string): Promise<PostMetaData[]> => {
  const needle = tag.toLowerCase();
  return (await fetchMarkdownPostsMetadata()).filter((post) =>
    post.tags.some((postTag) => postTag.toLowerCase() === needle),
  );
};

/**
 * All unique tags, sorted (metadata only).
 */
export const getAllTags = async (): Promise<string[]> => {
  const tagSet = new Set<string>();
  for (const post of await fetchMarkdownPostsMetadata()) {
    for (const tag of post.tags) tagSet.add(tag);
  }
  return [...tagSet].sort();
};

/**
 * Get a single post by slug WITH content.
 */
export const getPostBySlug = fetchMarkdownPostBySlug;

/**
 * All posts metadata (without content), newest first.
 */
export const getAllPosts = (): Promise<PostMetaData[]> =>
  fetchMarkdownPostsMetadata();

/**
 * Group posts by category (metadata only). Includes an "All" bucket.
 */
export const groupPostsByCategory = (
  posts: PostMetaData[],
): Record<string, PostMetaData[]> => {
  const categoryMap: Record<string, PostMetaData[]> = { All: posts };
  for (const post of posts) {
    const category = post.category || 'UNCATEGORIZED';
    (categoryMap[category] ??= []).push(post);
  }
  return categoryMap;
};
