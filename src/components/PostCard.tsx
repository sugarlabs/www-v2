import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarRange, ArrowRight, Newspaper, Share2 } from 'lucide-react';
import type { PostMetaData } from '@/utils/posts-utils';
import { cardClasses } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post?: PostMetaData;
  /** Link target of the card. Required unless `isLoading`. */
  href?: string;
  viewMode: 'grid' | 'list';
  isLoading?: boolean;
  /** When provided, a share button is shown on the image. */
  onShareClick?: (post: PostMetaData, e: React.MouseEvent) => void;
}

const PostCard: React.FC<PostCardProps> = React.memo(
  ({ post, href, viewMode, isLoading = false, onShareClick }) => {
    // Skeleton loading state
    if (isLoading || !post || !href) {
      return (
        <div
          className={`bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden animate-pulse ${
            viewMode === 'list' ? 'flex' : ''
          }`}
          aria-hidden="true"
        >
          <div className={viewMode === 'list' ? 'w-1/3' : 'h-56'}>
            <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
          </div>
          <div
            className={`${viewMode === 'list' ? 'w-2/3' : ''} px-6 py-12 space-y-4`}
          >
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
            <div className="flex justify-between">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16" />
            </div>
          </div>
        </div>
      );
    }

    // Actual post content
    return (
      <article
        className={cn(
          cardClasses(true),
          'relative rounded-md overflow-hidden group',
          viewMode === 'list' && 'flex',
        )}
      >
        <div className={`${viewMode === 'list' ? 'w-1/3' : ''} relative`}>
          <div
            className={`${viewMode === 'list' ? 'h-full' : 'h-56'} overflow-hidden`}
          >
            {post.image ? (
              <img
                src={post.image}
                alt=""
                width={640}
                height={360}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-blue-100 via-purple-50 to-green-100 dark:from-blue-900/50 dark:via-purple-900/50 dark:to-green-900/50 flex items-center justify-center">
                <Newspaper
                  className="w-16 h-16 text-gray-400 dark:text-gray-500"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>

          {post.category && (
            <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-green-500 text-white rounded shadow-sm">
              {post.category}
            </span>
          )}

          {onShareClick && (
            // 44px hit area around a 32px visual circle.
            <button
              onClick={(e) => onShareClick(post, e)}
              className="absolute top-2 right-2 z-10 w-11 h-11 flex items-center justify-center rounded-full cursor-pointer group/share"
              aria-label={`Share "${post.title}"`}
              title="Share"
              type="button"
            >
              <span className="p-2 rounded-full bg-blue-600 text-white shadow transition-colors duration-150 group-hover/share:bg-blue-700">
                <Share2 size={16} aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        <div
          className={`${viewMode === 'list' ? 'w-2/3' : ''} p-6 flex flex-col justify-between`}
        >
          <div>
            <h3
              className={`font-bold text-gray-800 dark:text-gray-200 mb-3 line-clamp-2 group-hover:text-brand-600 group-focus-within:text-brand-600 dark:group-hover:text-brand-300 dark:group-focus-within:text-brand-300 transition-colors duration-150 ${
                viewMode === 'list' ? 'text-xl' : 'text-lg'
              }`}
            >
              {/* Stretched link: the whole card is clickable. */}
              <Link to={href} className="after:absolute after:inset-0">
                {post.title}
              </Link>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4 leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between">
            {post.date && (
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <CalendarRange size={14} className="mr-2" />
                {post.date}
              </div>
            )}
            <div
              className="flex items-center text-brand-600 dark:text-brand-300 text-sm font-medium transition-colors duration-150 group-hover:text-brand-700 dark:group-hover:text-brand-200"
              aria-hidden="true"
            >
              Read more
              <ArrowRight size={14} className="ml-1 mt-1" />
            </div>
          </div>
        </div>
      </article>
    );
  },
);

PostCard.displayName = 'PostCard';

export default PostCard;
