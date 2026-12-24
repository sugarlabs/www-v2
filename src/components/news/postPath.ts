/** "Sugar Activities" -> "sugar-activities"; "All" -> "all". */
export const categoryToPath = (category: string) =>
  category.toLowerCase().trim().replace(/\s+/g, '-');

/**
 * Canonical URL path of a post, using its own category.
 * Takes only the fields it needs so the build-time news feed can use it too.
 */
export const postPath = (post: { category?: string; slug: string }) =>
  `/news/${post.category ? categoryToPath(post.category) : 'all'}/${post.slug}`;
