import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  getMorePageBySlug,
  getMorePagesByCategory,
  getDefaultMorePageSlug,
} from '@/utils/more-utils';
import type { MorePage as MorePageType } from '@/utils/more-utils';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import MarkdownRenderer from '@/utils/MarkdownRenderer';
import MorePageSkeleton from '@/components/skeletons/MorePageSkeleton';
import { ArrowLeft } from 'lucide-react';

const MorePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [page, setPage] = useState<MorePageType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [pagesByCategory, setPagesByCategory] = useState<
    Record<string, MorePageType[]>
  >({});
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [notFoundSlug, setNotFoundSlug] = useState<string | null>(null);

  useEffect(() => {
    const loadPage = async () => {
      setIsLoading(true);
      try {
        const pagesData = await getMorePagesByCategory();
        setPagesByCategory(pagesData);
        setCategories([
          'All',
          ...Object.keys(pagesData).filter((cat) => cat !== 'All'),
        ]);

        if (slug) {
          const fetchedPage = await getMorePageBySlug(slug);

          if (fetchedPage) {
            setPage(fetchedPage);
            setNotFoundSlug(null);
            document.title = fetchedPage.title + ' - Sugar Labs';

            if (fetchedPage.category) {
              setActiveCategory(fetchedPage.category);
            }
          } else {
            setPage(null);
            setNotFoundSlug(slug ?? null);
            document.title = 'Page Not Found - Sugar Labs';
          }
        } else {
          const defaultSlug = await getDefaultMorePageSlug();
          if (defaultSlug) {
            navigate(`/more/${defaultSlug}`, { replace: true });
          }
        }
      } catch (error) {
        console.error('Error loading page:', error);
        setPage(null);
        setNotFoundSlug(slug ?? null);
      } finally {
        setIsLoading(false);
      }
    };

    loadPage();
  }, [slug, navigate]);

  if (isLoading) {
    return (
      <>
        <Header />
        <MorePageSkeleton />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="page-fade container mx-auto px-4 pt-18 pb-8">
        {/* Navigation Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="mb-8 px-4 py-2 min-h-11 inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors rounded hover:bg-blue-50 dark:hover:bg-blue-900/30"
          >
            <ArrowLeft className="h-5 w-5 mr-2" aria-hidden="true" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold border-b-2 border-red-500 pb-2 text-gray-900 dark:text-gray-100 break-words">
            {page ? page.title : 'Page Not Found'}
          </h1>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="md:w-1/4">
            <nav
              className="bg-gray-50 dark:bg-gray-800 p-4 rounded-md shadow-md text-gray-900 dark:text-gray-100"
              aria-label="More pages"
            >
              {/* Category Navigation */}
              <div className="mb-6">
                <h3 className="font-bold text-xl mb-2">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={activeCategory === category}
                      className={`min-h-11 px-3 py-1 rounded text-sm transition-colors duration-150 ${
                        activeCategory === category
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Page Links */}
              <h3 className="font-bold text-xl mb-4">
                {activeCategory === 'All'
                  ? 'All Pages'
                  : activeCategory + ' Pages'}
              </h3>
              <ul className="space-y-2">
                {pagesByCategory[activeCategory]?.map((linkPage) => (
                  <li key={linkPage.slug}>
                    <Link
                      to={`/more/${linkPage.slug}`}
                      aria-current={
                        linkPage.slug === page?.slug ? 'page' : undefined
                      }
                      className={`block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                        linkPage.slug === page?.slug
                          ? 'bg-red-100 text-red-600 font-medium dark:bg-red-500/10 dark:text-red-300'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {linkPage.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="md:w-3/4 min-w-0">
            <div className="bg-white dark:bg-gray-900 rounded-md shadow-md p-4 sm:p-6 text-gray-900 dark:text-gray-100">
              {page ? (
                <div className="break-words">
                  <MarkdownRenderer
                    content={page.content}
                    frontmatter={{
                      title: page.title,
                      slug: page.slug,
                      category: page.category ?? null,
                    }}
                  />
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="mx-auto w-20 h-20 flex items-center justify-center bg-red-100 dark:bg-red-500/10 rounded-full mb-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-10 w-10 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                    The page you are looking for has been deleted or is not
                    present
                  </h3>

                  {notFoundSlug && (
                    <p className="mb-4 text-gray-600 dark:text-gray-400">
                      Page was not found.
                    </p>
                  )}

                  <div className="mb-8">
                    <Link
                      to="/"
                      className="inline-block px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      Go Back to Home
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MorePage;
