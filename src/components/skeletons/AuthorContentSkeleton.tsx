import React from 'react';

/*About section skeleton (Markdown content) for author*/
export const AboutSectionSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm p-4 sm:p-6 lg:p-8 mb-6 lg:mb-8">
      {/* Section heading */}
      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-md w-48 mb-4 animate-pulse" />

      {/* Paragraph lines */}
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-11/12 animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-10/12 animate-pulse" />
      </div>
    </div>
  );
};

/**
 * Articles section skeleton
 */
export const ArticlesSectionSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded-md w-40 animate-pulse" />

        {/* Controls skeleton */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md w-full sm:w-48 animate-pulse" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md w-32 animate-pulse" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md w-32 animate-pulse" />
        </div>
      </div>

      {/* Article cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

/**
 * Individual article card skeleton
 */
export const ArticleCardSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-md p-4 bg-white dark:bg-gray-800">
      {/* Title - 2 lines */}
      <div className="space-y-2 mb-3">
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse" />
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-4/5 animate-pulse" />
      </div>

      {/* Excerpt - 2 lines */}
      <div className="space-y-2 mb-3">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-11/12 animate-pulse" />
      </div>

      {/* Metadata line */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20 animate-pulse" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24 animate-pulse" />
        </div>
        <div className="h-6 bg-blue-200 dark:bg-blue-500/10 rounded w-24 animate-pulse" />
      </div>
    </div>
  );
};

/**
 * Profile stats sidebar skeleton
 */
export const ProfileStatsSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm p-6 mb-6">
      {/* Title */}
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-md w-32 mb-4 animate-pulse" />

      {/* Stats items */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-28 animate-pulse" />
          <div className="h-5 bg-blue-200 dark:bg-blue-500/10 rounded w-8 animate-pulse" />
        </div>
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 animate-pulse" />
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-6 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

/**
 * Categories sidebar skeleton
 */
export const CategoriesSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm p-6">
      {/* Title */}
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-md w-28 mb-4 animate-pulse" />

      {/* Category items */}
      <div className="space-y-2">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="flex justify-between items-center p-2 bg-gray-100 dark:bg-gray-700/30 rounded-md"
          >
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-32 animate-pulse" />
            <div className="h-5 bg-gray-200 dark:bg-gray-600 rounded w-8 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
};
