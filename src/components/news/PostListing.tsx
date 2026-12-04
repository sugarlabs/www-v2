import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Grid, List, Search } from 'lucide-react';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { Dropdown } from '@/components/shared/Dropdown';
import { postPath } from '@/components/news/postPath';
import type {
  SortOption,
  usePostFilters,
} from '@/components/news/usePostFilters';

interface PostListingProps {
  filters: ReturnType<typeof usePostFilters>;
  sortOptions: SortOption[];
  /** Total number of posts before filtering. */
  totalCount: number;
  /** Left side of the toolbar, e.g. "Articles (12)". */
  heading: ReactNode;
  searchPlaceholder: string;
  /** Message when there are no posts at all (not just no matches). */
  emptyMessage: string;
}

const viewButtonClasses = (active: boolean) =>
  `w-11 h-11 flex items-center justify-center rounded transition-colors duration-150 ${
    active
      ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-300 shadow-sm'
      : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300'
  }`;

/**
 * Toolbar (search, category, sort, grid/list), post grid, empty state and
 * pagination. Shared by the author and tag pages.
 */
const PostListing = ({
  filters,
  sortOptions,
  totalCount,
  heading,
  searchPlaceholder,
  emptyMessage,
}: PostListingProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const topRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (page: number) => {
    filters.setPage(page);
    topRef.current?.scrollIntoView({ block: 'start' });
  };

  return (
    <div ref={topRef} className="scroll-mt-16 md:scroll-mt-20">
      <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            {heading}
          </div>

          {totalCount > 0 && (
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  value={filters.searchTerm}
                  onChange={(e) => filters.setSearchTerm(e.target.value)}
                  className="min-h-11 pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-sm w-full sm:w-auto placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>

              <Dropdown
                label="Filter by category"
                options={filters.categories}
                value={filters.category}
                onChange={filters.setCategory}
                className="sm:w-44"
              />

              <Dropdown
                label="Sort articles"
                options={sortOptions}
                value={filters.sortBy}
                onChange={filters.setSortBy}
                className="sm:w-40"
              />

              <div
                className="flex self-start bg-gray-100 dark:bg-gray-700 rounded-md p-1"
                role="group"
                aria-label="Layout"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Grid view"
                  title="Grid view"
                  className={viewButtonClasses(viewMode === 'grid')}
                >
                  <Grid className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="List view"
                  title="List view"
                  className={viewButtonClasses(viewMode === 'list')}
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {filters.filtered.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-8 sm:p-12 text-center">
          <Search
            className="w-12 h-12 mx-auto mb-4 text-gray-400"
            aria-hidden="true"
          />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            {filters.isFiltered ? 'No matching articles' : 'No articles found'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {filters.isFiltered
              ? 'Try adjusting your search or filter criteria'
              : emptyMessage}
          </p>
          {filters.isFiltered && (
            <button
              type="button"
              onClick={filters.clearFilters}
              className="mt-6 min-h-11 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div
            data-reveal
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                : 'space-y-6'
            }
          >
            {filters.visible.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                href={postPath(post)}
                viewMode={viewMode}
              />
            ))}
          </div>

          <Pagination
            currentPage={filters.currentPage}
            totalPages={filters.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default PostListing;
