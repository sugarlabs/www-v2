import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGoBack } from '@/lib/useGoBack';
import { ArrowLeft, BookOpen, User, Building } from 'lucide-react';

import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import MarkdownRenderer from '@/utils/MarkdownRenderer';
import { getAuthorBySlug, Author } from '@/utils/author-utils';
import { getPostsByAuthor, PostMetaData } from '@/utils/posts-utils';
import AuthorProfileSkeleton from '@/components/skeletons/AuthorProfileSkeleton';
import {
  AboutSectionSkeleton,
  ArticlesSectionSkeleton,
  ProfileStatsSkeleton,
  CategoriesSkeleton,
} from '@/components/skeletons/AuthorContentSkeleton';
import PostListing from '@/components/news/PostListing';
import {
  usePostFilters,
  byDateDesc,
  byTitle,
  type SortOption,
} from '@/components/news/usePostFilters';

const ITEMS_PER_PAGE = 6;
const SORT_OPTIONS: SortOption[] = [
  { value: 'date', label: 'Sort by Date', compare: byDateDesc },
  { value: 'title', label: 'Sort by Title', compare: byTitle },
];

const AuthorProfile = ({ slug }: { slug: string }) => {
  const navigate = useNavigate();
  const goBack = useGoBack('/authors');

  const [author, setAuthor] = useState<Author | null>(null);
  const [posts, setPosts] = useState<PostMetaData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const filters = usePostFilters(posts, SORT_OPTIONS, ITEMS_PER_PAGE);
  const categoryCount = filters.categories.length - 1;

  const hasAuthorAbout =
    author?.content &&
    author.content
      .replace(/<!--[\s\S]*?-->/g, '') // removes HTML comments
      .trim().length > 0;

  useEffect(() => {
    let current = true;
    const loadAuthorData = async () => {
      setIsLoading(true);
      try {
        const [authorData, authorPosts] = await Promise.all([
          getAuthorBySlug(slug),
          getPostsByAuthor(slug),
        ]);

        if (!current) return;
        if (!authorData) {
          setError('Author not found');
          return;
        }

        setAuthor(authorData);
        setPosts(authorPosts);
        document.title = `${authorData.name} - SugarLabs`;
      } catch (err) {
        if (!current) return;
        console.error('Error loading author:', err);
        setError('Failed to load author information');
      } finally {
        if (current) setIsLoading(false);
      }
    };

    loadAuthorData();
    return () => {
      current = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen page-fade">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Author Profile Skeleton */}
            <AuthorProfileSkeleton />

            {/* 2-Column Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
              {/* Main Content - Left */}
              <div className="xl:col-span-3">
                <AboutSectionSkeleton />
                <ArticlesSectionSkeleton />
              </div>

              {/* Sidebar - Right */}
              <div>
                <ProfileStatsSkeleton />
                <CategoriesSkeleton />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !author) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-16 text-center min-h-screen flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4 text-blue-600 dark:text-blue-400">
            Author Not Found
          </h1>
          <p className="mb-8 text-gray-600 dark:text-gray-400">
            The author profile you're looking for doesn't exist.
          </p>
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

          {/* Author Header */}
          <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 lg:p-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 lg:gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                {author.avatar ? (
                  <img
                    src={author.avatar}
                    alt=""
                    width={128}
                    height={128}
                    className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full object-cover border-4 border-blue-100 dark:border-blue-500/30"
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <User
                      className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              {/* Author Info */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 break-words">
                  {author.name}
                </h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                  <span className="text-lg lg:text-xl text-blue-600 dark:text-blue-400 font-medium">
                    {author.title}
                  </span>
                  {author.organization && (
                    <>
                      <span className="hidden sm:inline text-gray-400 dark:text-gray-500">
                        at
                      </span>
                      <div className="flex items-center justify-center sm:justify-start gap-1 text-gray-700 dark:text-gray-300">
                        <Building className="w-4 h-4" aria-hidden="true" />
                        <span className="font-medium">
                          {author.organization}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-base lg:text-lg mb-4 max-w-2xl">
                  {author.description}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {posts.length}{' '}
                      {posts.length === 1 ? 'Article' : 'Articles'}
                    </span>
                  </div>
                  {author.organization && (
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-700/50 px-3 py-1 rounded">
                      <Building className="w-4 h-4" aria-hidden="true" />
                      <span>{author.organization}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
            {/* Author Content */}
            <div className="xl:col-span-3 min-w-0">
              {/* About Section */}
              {hasAuthorAbout && (
                <div
                  data-reveal
                  className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 lg:p-8 mb-6 lg:mb-8 break-words"
                >
                  <MarkdownRenderer content={author.content} />
                </div>
              )}

              {/* Articles Section */}
              <PostListing
                filters={filters}
                sortOptions={SORT_OPTIONS}
                totalCount={posts.length}
                heading={
                  <>
                    <BookOpen
                      className="w-5 h-5 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <h2 className="text-xl lg:text-2xl font-bold">
                      Articles ({filters.filtered.length})
                    </h2>
                  </>
                }
                searchPlaceholder="Search articles..."
                emptyMessage="Articles will appear here when published"
              />
            </div>

            {/* Sidebar */}
            <aside data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              {/* Author Stats Card */}
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Profile Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Total Articles
                    </span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {posts.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Categories
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {categoryCount}
                    </span>
                  </div>
                </div>
              </div>
              {/* Categories Card */}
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
                                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                            }`}
                          >
                            <span className="text-sm font-medium">
                              {category}
                            </span>
                            <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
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

/** Reset loading and filter state when navigating to a different author. */
const AuthorPage = () => {
  const { slug } = useParams<{ slug: string }>();
  return slug ? <AuthorProfile key={slug} slug={slug} /> : null;
};

export default AuthorPage;
