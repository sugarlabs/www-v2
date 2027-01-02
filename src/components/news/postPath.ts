import type { PostMetaData } from '@/utils/posts-utils';

/** "Sugar Activities" -> "sugar-activities"; "All" -> "all". */
export const categoryToPath = (category: string) =>
  category.toLowerCase().trim().replace(/\s+/g, '-');

/** Canonical URL path of a post, using its own category. */
export const postPath = (post: PostMetaData) =>
  `/news/${post.category ? categoryToPath(post.category) : 'all'}/${post.slug}`;

/** Treat the tag text as one URL path segment. */
export const tagPath = (tag: string) => `/tags/${encodeURIComponent(tag)}`;
