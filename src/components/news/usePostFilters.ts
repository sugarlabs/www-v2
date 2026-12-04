import { useEffect, useMemo, useState } from 'react';
import type { PostMetaData } from '@/utils/posts-utils';

export type SortOption = {
  value: string;
  label: string;
  compare: (a: PostMetaData, b: PostMetaData) => number;
};

export const byDateDesc = (a: PostMetaData, b: PostMetaData) =>
  new Date(b.date).getTime() - new Date(a.date).getTime();

export const byTitle = (a: PostMetaData, b: PostMetaData) =>
  a.title.localeCompare(b.title);

const useDebouncedValue = <T>(value: T, delay: number) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);
  return debounced;
};

/** Search, category filter, sort and pagination over a list of posts. */
export const usePostFilters = (
  posts: PostMetaData[],
  sortOptions: SortOption[],
  itemsPerPage: number,
) => {
  const [searchTerm, setSearchTermState] = useState('');
  const [category, setCategoryState] = useState('All');
  const [sortBy, setSortByState] = useState(sortOptions[0].value);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(searchTerm, 250);

  const setSearchTerm = (value: string) => {
    setSearchTermState(value);
    setPage(1);
  };
  const setCategory = (value: string) => {
    setCategoryState(value);
    setPage(1);
  };
  const setSortBy = (value: string) => {
    setSortByState(value);
    setPage(1);
  };
  const clearFilters = () => {
    setSearchTermState('');
    setCategoryState('All');
    setPage(1);
  };

  /** Categories with their post counts, "All" first. */
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return [
      {
        value: 'All',
        label: `All categories (${posts.length})`,
        count: posts.length,
      },
      ...[...counts.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([value, count]) => ({
          value,
          label: `${value} (${count})`,
          count,
        })),
    ];
  }, [posts]);

  const filtered = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const compare =
      sortOptions.find((o) => o.value === sortBy)?.compare ?? byDateDesc;

    return posts
      .filter((post) => category === 'All' || post.category === category)
      .filter(
        (post) =>
          !query ||
          post.title.toLowerCase().includes(query) ||
          post.excerpt?.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
      .sort(compare);
  }, [posts, debouncedSearch, category, sortBy, sortOptions]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return {
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    sortBy,
    setSortBy,
    clearFilters,
    isFiltered: Boolean(searchTerm) || category !== 'All',
    categories,
    filtered,
    visible,
    currentPage,
    totalPages,
    setPage,
  };
};
