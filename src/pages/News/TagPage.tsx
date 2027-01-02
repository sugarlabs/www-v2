import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useGoBack } from '@/lib/useGoBack';
import { ArrowLeft, Tag, Filter, BookOpen, TrendingUp } from 'lucide-react';

import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { getPostsByTag, PostMetaData } from '@/utils/posts-utils';
import TagPageSkeleton from '@/components/skeletons/TagPageSkeleton';
import PostListing from '@/components/news/PostListing';
import { tagPath } from '@/components/news/postPath';
import {
  usePostFilters,
  byDateDesc,
  byTitle,
  type SortOption,
} from '@/components/news/usePostFilters';

const ITEMS_PER_PAGE = 8;

const TagPage: React.FC = () => {
  const { tag } = useParams<{ tag: string }>();
  const navigate = useNavigate();
  const goBack = useGoBack('/news');

  const [posts, setPosts] = useState<PostMetaData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sortOptions = useMemo<SortOption[]>(() => {
    const needle = tag?.toLowerCase() ?? '';
    const relevance = (post: PostMetaData) =>
      post.tags.filter((t) => t.toLowerCase().includes(needle)).length;
    return [
      { value: 'date', label: 'Latest First', compare: byDateDesc },
      { value: 'title', label: 'A-Z', compare: byTitle },
      {
        value: 'relevance',
        label: 'Most Relevant',
        compare: (a, b) => relevance(b) - relevance(a),
      },
    ];
  }, [tag]);
  const filters = usePostFilters(posts, sortOptions, ITEMS_PER_PAGE);
  const categoryCount = filters.categories.length - 1;

  // Most frequent other tags on these posts.
  const relatedTags = useMemo(() => {
    const frequency: Record<string, number> = {};
    for (const post of posts) {
      for (const postTag of post.tags) {
        if (postTag !== tag) frequency[postTag] = (frequency[postTag] ?? 0) + 1;
      }
    }
    return Object.entries(frequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 8)
      .map(([tagName]) => tagName);
  }, [posts, tag]);

  useEffect(() => {
    const loadTagData = async () => {
      if (!tag) return;

      setIsLoading(true);
      try {
        setPosts(await getPostsByTag(tag));
        document.title = `#${tag} - SugarLabs`;
      } catch (err) {
        console.error('Error loading tag posts:', err);
        setError('Failed to load posts');
      } finally {
        setIsLoading(false);
      }
    };

    loadTagData();
  }, [tag]);

  if (isLoading) {
    return (
      <>
        <Header />
        <TagPageSkeleton />
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-16 text-center min-h-screen flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4 text-red-600 dark:text-red-400">
            Error Loading Posts
          </h1>
          <p className="mb-8 text-gray-600 dark:text-gray-400">{error}</p>
          <button
            onClick={() => navigate('/news')}
            className="px-6 py-2 min-h-11 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors mx-auto"
          >
            Back to News
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen page-fade">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Back Button */}
          <button
            type="button"
            onClick={goBack}
            className="mb-6 px-4 py-2 min-h-11 flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors rounded hover:bg-blue-50 dark:hover:bg-blue-900/30"
          >
            <ArrowLeft className="h-5 w-5 mr-2" aria-hidden="true" />
            Back
          </button>

          {/* Tag Header */}
          <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-500/10 rounded-full">
                  <Tag
                    className="w-8 h-8 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                </div>
                <h1 className="min-w-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white break-words">
                  #{tag}
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
                {posts.length} {posts.length === 1 ? 'article' : 'articles'}{' '}
                tagged with #{tag}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 px-4 py-2 rounded">
                  <BookOpen
                    className="w-4 h-4 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span className="font-medium dark:text-gray-200">
                    {posts.length} Articles
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-green-50 dark:bg-green-500/10 px-4 py-2 rounded">
                  <TrendingUp
                    className="w-4 h-4 text-green-600 dark:text-green-400"
                    aria-hidden="true"
                  />
                  <span className="font-medium dark:text-gray-200">
                    {categoryCount} Categories
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-500/10 px-4 py-2 rounded">
                  <Tag
                    className="w-4 h-4 text-purple-600 dark:text-purple-400"
                    aria-hidden="true"
                  />
                  <span className="font-medium dark:text-gray-200">
                    {relatedTags.length} Related Tags
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
            {/* Main Content */}
            <div className="xl:col-span-3 min-w-0">
              <PostListing
                filters={filters}
                sortOptions={sortOptions}
                totalCount={posts.length}
                heading={
                  <>
                    <Filter
                      className="w-5 h-5 text-gray-600 dark:text-gray-400"
                      aria-hidden="true"
                    />
                    <span className="font-medium">
                      Showing {filters.filtered.length} of {posts.length}{' '}
                      articles
                    </span>
                  </>
                }
                searchPlaceholder="Search in results..."
                emptyMessage={`No articles are tagged with #${tag} yet.`}
              />
            </div>

            {/* Sidebar */}
            <aside
              data-reveal
              style={{ '--i': 1 } as React.CSSProperties}
              className="space-y-6"
            >
              {/* Related Tags */}
              {relatedTags.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Related Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {relatedTags.map((relatedTag) => (
                      <Link
                        key={relatedTag}
                        to={tagPath(relatedTag)}
                        className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-blue-100 dark:hover:bg-blue-800 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                      >
                        #{relatedTag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Tag Stats */}
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Tag Statistics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Total Articles
                    </span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {posts.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Categories
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {categoryCount}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                      Related Tags
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {relatedTags.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Popular in Category */}
              {categoryCount > 1 && (
                <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Categories
                  </h3>
                  <div className="space-y-2">
                    {filters.categories
                      .slice(1)
                      .map(({ value: category, count }) => {
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => filters.setCategory(category)}
                            aria-pressed={filters.category === category}
                            className={`w-full min-h-11 flex justify-between items-center p-2 rounded transition-colors text-left ${
                              filters.category === category
                                ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                            }`}
                          >
                            <span className="text-sm font-medium">
                              {category}
                            </span>
                            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TagPage;
