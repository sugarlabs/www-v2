import { useState, useEffect, useCallback } from 'react';
import ShareModal from '@/components/ShareModal';
import { Share2 } from 'lucide-react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { useGoBack } from '@/lib/useGoBack';
import { getPostBySlug, Post } from '@/utils/posts-utils';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import MarkdownRenderer, { type ZoomedImage } from '@/utils/MarkdownRenderer';
import Lightbox from '@/components/news/Lightbox';
import ArticleSkeleton from '@/components/skeletons/ArticlesSkeleton';

const NewsArticle = ({ slug }: { slug: string }) => {
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const { category } = useParams<{ category?: string }>();
  const location = useLocation();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // One lightbox for the featured image and the images inside the article.
  const [zoomedImage, setZoomedImage] = useState<ZoomedImage | null>(null);
  const closeLightbox = useCallback(() => setZoomedImage(null), []);
  const closeShareModal = useCallback(() => setShareModalOpen(false), []);

  // Load post data when slug changes
  useEffect(() => {
    let current = true;

    const loadPost = async () => {
      setIsLoading(true);
      try {
        const fetchedPost = await getPostBySlug(slug);
        if (!current) return;

        if (!fetchedPost) {
          setError('Post not found');
          setPost(null);
        } else {
          setPost(fetchedPost);
          setError(null);
          document.title = fetchedPost.title || 'News Detail';
        }
      } catch (err) {
        if (!current) return;
        console.error('Error loading post:', err);
        setError('Failed to load the post. Please try again later.');
        setPost(null);
      } finally {
        if (current) setIsLoading(false);
      }
    };

    loadPost();
    return () => {
      current = false;
    };
  }, [slug]);

  // Back to wherever the reader came from (a tag, an author, a news page);
  // opened directly, fall back to the post's category.
  const handleGoBack = useGoBack(
    `/news/${
      category ??
      (post?.category
        ? post.category.toLowerCase().replace(/\s+/g, '-')
        : 'all')
    }${location.search}`,
  );

  if (isLoading && !post) {
    return (
      <>
        <Header />
        <ArticleSkeleton />
        <Footer />
      </>
    );
  }

  // Error state or post not found
  if (error || !post) {
    return (
      <>
        <Header />
        <div className="container mx-auto px-4 py-16 text-center min-h-screen flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4 text-blue-600 dark:text-blue-400">
            {error || 'Post Not Found'}
          </h1>
          <p className="mb-8 text-gray-600 dark:text-gray-400">
            The post you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={handleGoBack}
            className="px-6 py-2 min-h-11 bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors mx-auto"
          >
            Back to News
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // Successful post rendering
  return (
    <>
      <Header />
      <article className="page-fade container mx-auto px-4 pt-18 pb-8 max-w-4xl bg-white dark:bg-gray-900 rounded-md">
        {/* Back button */}
        <button
          type="button"
          onClick={handleGoBack}
          className="mb-6 px-4 py-2 min-h-11 flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors rounded hover:bg-blue-50 dark:hover:bg-gray-800"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to News
        </button>

        {/* Article Header */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          {post.category && (
            <span className="inline-block px-3 py-1 text-sm font-semibold bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-300 mb-4 rounded">
              {post.category}
            </span>
          )}
          <div className="flex items-start gap-3 mb-4">
            <h1 className="min-w-0 text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 break-words">
              {post.title}
            </h1>
            {/* 44px hit area around a 32px visual circle. */}
            <button
              onClick={() => setShareModalOpen(true)}
              className="shrink-0 w-11 h-11 flex items-center justify-center rounded-full cursor-pointer group/share"
              title="Share"
              aria-label="Share this post"
              type="button"
            >
              <span className="p-2 rounded-full bg-blue-600 text-white shadow transition-colors duration-150 group-hover/share:bg-blue-700">
                <Share2 size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
          <div className="flex flex-wrap items-center text-gray-500 dark:text-gray-400 mb-3">
            {post.date && (
              <>
                <span className="mr-4 flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <time dateTime={post.date}>{post.date}</time>
                </span>
                {post.author && <span className="mr-4">•</span>}
              </>
            )}
            {post.author && (
              <Link
                to={`/authors/${post.author.slug}`}
                className="flex items-center hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                {post.author.name}
              </Link>
            )}
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/tags/${tag}`}
                  className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-1 rounded hover:bg-blue-100 dark:hover:bg-gray-700 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Featured Image */}
        {post.image && (
          <button
            type="button"
            className="block w-full mb-8 rounded-md overflow-hidden shadow-sm max-w-2xl mx-auto bg-gray-50 dark:bg-gray-800 cursor-zoom-in"
            onClick={() => setZoomedImage({ src: post.image, alt: post.title })}
            aria-label="Enlarge featured image"
          >
            <img
              src={post.image}
              alt={post.title}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto max-h-80 object-contain mx-auto"
            />
          </button>
        )}

        {/* Article Content */}
        <div className="mb-12 break-words">
          <MarkdownRenderer
            content={post.content}
            onImageClick={setZoomedImage}
          />
        </div>

        {/* Author Bio Section */}
        {post.author && (
          <div data-reveal>
            <Link
              to={`/authors/${post.author.slug}`}
              className="group bg-blue-50 dark:bg-gray-800 dark:text-white rounded-md p-6 my-8 flex items-center space-x-4 hover:bg-blue-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="w-16 h-16 flex-shrink-0">
                {post.author.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xl">
                    {post.author.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-lg text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  About {post.author.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  {post.author.description}
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                  View profile →
                </p>
              </div>
            </Link>
          </div>
        )}

        {/* Tags Section */}
        {post.tags && post.tags.length > 0 && (
          <div
            data-reveal
            className="border-t border-gray-200 dark:border-gray-700 pt-6 mb-8"
          >
            <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-100">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/tags/${tag}`}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-sm hover:bg-blue-100 dark:hover:bg-gray-700 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Lightbox image={zoomedImage} onClose={closeLightbox} />
      <ShareModal
        open={shareModalOpen}
        onClose={closeShareModal}
        url={
          post
            ? `${window.location.origin}/news/${category || 'all'}/${post.slug}`
            : ''
        }
        title={post?.title || ''}
        excerpt={post?.excerpt || ''}
      />
      <Footer />
    </>
  );
};

/** Give each article its own loading state and dialogs. */
const NewsDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  return slug ? <NewsArticle key={slug} slug={slug} /> : null;
};

export default NewsDetailPage;
