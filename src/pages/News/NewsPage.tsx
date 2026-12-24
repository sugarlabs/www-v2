import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useDeferredValue,
  useCallback,
} from 'react';
import ShareModal from '@/components/ShareModal';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import {
  getAllPosts,
  groupPostsByCategory,
  PostMetaData,
} from '@/utils/posts-utils';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { Grid3X3, List, Mail, Rss, Search, Tag, Info, X } from 'lucide-react';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { categoryToPath } from '@/components/news/postPath';

/** Category of the Sweet Spot newsletter, pinned after All with a label. */
const NEWSLETTER_CATEGORY = 'SWEET SPOT';

type ViewMode = 'grid' | 'list';
const VIEW_KEY = 'sugarlabs_news_view_preference';
const isViewMode = (value: unknown): value is ViewMode =>
  value === 'grid' || value === 'list';

const getSavedViewPreference = (): ViewMode => {
  try {
    const saved = localStorage.getItem(VIEW_KEY);
    if (isViewMode(saved)) return saved;
  } catch (error) {
    console.warn('Failed to read view preference from localStorage:', error);
  }
  return 'grid';
};

const NewsPage: React.FC = () => {
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [sharePostData, setSharePostData] = useState<PostMetaData | null>(null);
  const navigate = useNavigate();
  const { category: categoryParam } = useParams<{ category?: string }>();

  const [postsByCategory, setPostsByCategory] = useState<
    Record<string, PostMetaData[]>
  >({});
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const articlesRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 9;
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewModeState] = useState<ViewMode>(
    getSavedViewPreference,
  );
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState<string>(() => {
    const params = new URLSearchParams(location.search);
    return params.get('q') || '';
  });

  const setViewMode = (newMode: ViewMode) => {
    setViewModeState(newMode);
    try {
      localStorage.setItem(VIEW_KEY, newMode);
    } catch (error) {
      console.error('Failed to save view preference to localStorage:', error);
    }
  };

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const allPosts = await getAllPosts();
        const grouped = groupPostsByCategory(allPosts);
        setPostsByCategory(grouped);
        setCategories(Object.keys(grouped));
      } catch (err) {
        console.error(err);
        setError('Failed to load news');
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (!categories.length) return;
    if (categoryParam) {
      const formatted = categoryParam.toLowerCase().replace(/-/g, ' ').trim();
      const match = categories.find((cat) => cat.toLowerCase() === formatted);
      setActiveCategory(match ?? 'All');
    } else {
      setActiveCategory('All');
    }
  }, [categoryParam, categories]);

  // Keep searchTerm in sync with the URL (?q=)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    setSearchTerm(q);
  }, [location.search]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === VIEW_KEY && isViewMode(e.newValue)) {
        setViewModeState(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const sortedCategories = useMemo(() => {
    // The newsletter (Sweet Spot) sits right after All.
    const others = categories
      .filter((c) => c !== 'All' && c !== NEWSLETTER_CATEGORY)
      .sort((a, b) => a.localeCompare(b));
    const newsletter = categories.includes(NEWSLETTER_CATEGORY)
      ? [NEWSLETTER_CATEGORY]
      : [];
    return ['All', ...newsletter, ...others];
  }, [categories]);

  // Filtering runs on a deferred copy so typing stays responsive.
  const deferredSearch = useDeferredValue(searchTerm);
  const filteredPosts = useMemo(() => {
    const posts = postsByCategory[activeCategory] || [];
    const query = deferredSearch.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query),
    );
  }, [postsByCategory, activeCategory, deferredSearch]);

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);
  const pageParam = new URLSearchParams(location.search).get('page');
  const requestedPage =
    pageParam && /^[1-9]\d*$/.test(pageParam) ? Number(pageParam) : 1;
  const currentPage = Number.isSafeInteger(requestedPage)
    ? Math.min(requestedPage, Math.max(1, totalPages))
    : 1;

  const visiblePosts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredPosts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPosts, currentPage]);

  const activeCategoryPath = categoryToPath(activeCategory);
  const searchQuery = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : '';

  // The URL is the source of truth for the category (and ?q= for search).
  const handleCategoryClick = (cat: string) => {
    navigate(`/news/${categoryToPath(cat)}${searchQuery}`);
  };

  const updateSearch = (value: string) => {
    setSearchTerm(value);
    const query = value ? `?q=${encodeURIComponent(value)}` : '';
    navigate(`/news/${activeCategoryPath}${query}`, { replace: true });
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(location.search);
    if (page === 1) params.delete('page');
    else params.set('page', String(page));
    navigate(
      { pathname: location.pathname, search: params.toString() },
      { preventScrollReset: true },
    );
    articlesRef.current?.scrollIntoView({ block: 'start' });
  };

  const handleShareClick = useCallback(
    (post: PostMetaData, e: React.MouseEvent) => {
      e.stopPropagation();
      setSharePostData(post);
      setShareModalOpen(true);
    },
    [],
  );
  const closeShareModal = useCallback(() => setShareModalOpen(false), []);

  if (error) {
    return (
      <>
        <Header />
        <div className="min-h-screen page-fade">
          <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold font-Caveat text-blue-600 dark:text-blue-400 mb-8">
              NEWS
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-md p-8 shadow-sm border border-gray-100 dark:border-gray-700 max-w-md mx-auto">
              <div className="text-red-500 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Oops! Something went wrong
              </h2>
              <p className="text-red-600 mb-6">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors duration-150 font-medium"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen page-fade">
        <section className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="container mx-auto px-4 pt-12 pb-8 md:pt-20 md:pb-12">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="mb-6 text-6xl font-bold font-Caveat text-blue-600 dark:text-blue-400">
                NEWS
              </h1>

              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                Discover the latest innovations, community updates, and
                educational insights from the Sugar Labs ecosystem
              </p>

              {/* A plain link: the feed is a static file, not a route. */}
              <a
                href="/feed.xml"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                <Rss size={16} aria-hidden="true" />
                Subscribe with RSS
              </a>
            </div>
          </div>

          <div
            ref={articlesRef}
            className="container mx-auto px-4 py-8 scroll-mt-16 md:scroll-mt-20"
          >
            {/* Enhanced Filters and Controls */}
            <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm p-4 sm:p-6 mb-8 border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Search Bar */}
                <div className="flex-1">
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      placeholder="Search articles, topics, or categories..."
                      aria-label="Search articles"
                      value={searchTerm}
                      onChange={(e) => updateSearch(e.target.value)}
                      className="w-full pl-10 pr-12 py-3 border border-gray-200 bg-white text-gray-900 dark:bg-gray-700 dark:border-gray-600 dark:text-white rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-150"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => updateSearch('')}
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                        aria-label="Clear search"
                      >
                        <X size={20} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-4">
                  <div className="flex bg-gray-100 dark:bg-gray-700 rounded-md p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                      aria-label="Grid view"
                      className={`w-11 h-11 flex items-center justify-center rounded transition-colors duration-150 ${
                        viewMode === 'grid'
                          ? 'bg-white dark:bg-blue-600 dark:text-white text-blue-600 shadow-sm'
                          : 'text-gray-600 dark:text-gray-400 hover:text-blue-600'
                      }`}
                      title="Grid View"
                    >
                      <Grid3X3 size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                      aria-label="List view"
                      className={`w-11 h-11 flex items-center justify-center rounded transition-colors duration-150 ${
                        viewMode === 'list'
                          ? 'bg-white dark:bg-blue-600 dark:text-white text-blue-600 shadow-sm'
                          : 'text-gray-600 dark:text-gray-400 hover:text-blue-600'
                      }`}
                      title="List View"
                    >
                      <List size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Category Filters - Always Visible */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <Tag
                    className="text-gray-600 dark:text-gray-400 mr-2"
                    size={20}
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    Categories
                  </h3>
                </div>
                {/* One scrollable row on mobile, wrapping rows from sm up. */}
                <div className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                  {sortedCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryClick(cat)}
                      aria-pressed={activeCategory === cat}
                      className={`inline-flex items-center shrink-0 whitespace-nowrap min-h-11 px-4 py-2 rounded text-sm font-medium cursor-pointer transition-colors duration-150 ${
                        activeCategory === cat
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 dark:text-gray-300 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {cat === NEWSLETTER_CATEGORY ? (
                        <span className="inline-flex items-center gap-2">
                          <Mail
                            className={`h-4 w-4 ${activeCategory === cat ? 'text-white' : 'text-red-500 dark:text-red-400'}`}
                            aria-hidden="true"
                          />
                          {cat}
                          <span
                            className={`border-l pl-2 text-[10px] font-semibold tracking-widest uppercase ${
                              activeCategory === cat
                                ? 'border-white/30 text-white/80'
                                : 'border-gray-300 text-red-600 dark:border-gray-500 dark:text-red-400'
                            }`}
                          >
                            Newsletter
                          </span>
                        </span>
                      ) : (
                        cat
                      )}
                      {activeCategory === cat && (
                        <span className="ml-2 text-xs bg-white/25 text-white rounded px-2 py-0.5">
                          {(postsByCategory[cat] || []).length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Template Category Note */}
            {activeCategory.toLowerCase() === 'template' && (
              <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-md p-6 mb-8">
                <div className="flex items-start gap-3">
                  <Info
                    className="text-amber-600 dark:text-amber-500 mt-1 flex-shrink-0"
                    size={20}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-amber-800 dark:text-amber-300 font-medium">
                      <strong>Note:</strong> These are developer templates for
                      post formatting.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Current Category Display */}
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-Caveat text-blue-600 dark:text-blue-400 mb-2 break-words">
                {activeCategory} {searchTerm && `· "${searchTerm}"`}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span>{filteredPosts.length} articles found</span>
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => updateSearch('')}
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline text-sm"
                  >
                    Clear search
                  </button>
                )}
                {activeCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => handleCategoryClick('All')}
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline text-sm"
                  >
                    Remove filters
                  </button>
                )}
              </p>
            </div>

            {/* Posts Display */}
            <div className="mb-12">
              {/* Remounts when loading ends so the loaded grid fades in once
                  (the skeletons themselves never animate in). */}
              <div
                key={isLoading ? 'loading' : 'posts'}
                data-reveal={isLoading ? undefined : true}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'
                    : 'space-y-6 md:space-y-8'
                }
              >
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, index) => (
                    <PostCard
                      key={`skeleton-${index}`}
                      viewMode={viewMode}
                      isLoading
                    />
                  ))
                ) : visiblePosts.length === 0 ? (
                  // Empty state as a grid item
                  <div className="col-span-full text-center py-20">
                    <div className="bg-white dark:bg-gray-800 rounded-md p-8 sm:p-12 shadow-sm border border-gray-100 dark:border-gray-700 max-w-md mx-auto">
                      <Search
                        className="w-14 h-14 mx-auto mb-6 text-gray-400"
                        aria-hidden="true"
                      />
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                        No articles found
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {searchTerm
                          ? `No articles match "${searchTerm}" in this category.`
                          : 'There are no articles in this category yet.'}
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        {searchTerm && (
                          <button
                            type="button"
                            onClick={() => updateSearch('')}
                            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                          >
                            Clear Search
                          </button>
                        )}
                        {activeCategory !== 'All' && (
                          <button
                            type="button"
                            onClick={() => handleCategoryClick('All')}
                            className="px-6 py-3 bg-gray-100 text-gray-800 rounded hover:bg-gray-200 transition-colors dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                          >
                            Remove filters
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  visiblePosts.map((post) => (
                    <PostCard
                      key={post.slug}
                      post={post}
                      href={`/news/${activeCategoryPath}/${post.slug}${searchQuery}`}
                      viewMode={viewMode}
                      onShareClick={handleShareClick}
                    />
                  ))
                )}
              </div>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </section>
      </main>
      <ShareModal
        open={shareModalOpen}
        onClose={closeShareModal}
        url={
          sharePostData
            ? `${window.location.origin}/news/${activeCategoryPath}/${sharePostData.slug}`
            : ''
        }
        title={sharePostData?.title || ''}
        excerpt={sharePostData?.excerpt || ''}
      />
      <Footer />
    </>
  );
};

export default NewsPage;
