import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Props for the Pagination component.
 */
interface PaginationProps {
  /** The current active page number (1-based index). */
  currentPage: number;
  /** The total number of pages available. */
  totalPages: number;
  /** Callback function invoked when a page number is clicked. */
  onPageChange: (page: number) => void;
}

/**
 * A reusable Pagination component that renders previous/next buttons and page numbers.
 * Supports smart ellipses for large page counts. Mobile and desktop page
 * lists are both rendered and switched with CSS (no resize listener).
 */
const getMobilePages = (currentPage: number, totalPages: number) => {
  // Mobile: only the current page and its neighbours (e.g. 4 5 6), no
  // ellipses or first/last shortcuts, so the row never wraps.
  const start = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
  const end = Math.min(totalPages, start + 2);
  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
};

const getDesktopPages = (currentPage: number, totalPages: number) => {
  const pages: (number | '...')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (currentPage > 3) pages.push('...');
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (currentPage < totalPages - 2) pages.push('...');
  pages.push(totalPages);
  return pages;
};

const arrowClasses = (disabled: boolean) =>
  `w-11 h-11 rounded flex items-center justify-center transition-colors duration-150 ${
    disabled
      ? 'bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600'
      : 'bg-brand-600 text-white shadow-sm hover:bg-brand-700 dark:bg-brand-400 dark:text-gray-950 dark:hover:bg-brand-300'
  }`;

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const renderPages = (pages: (number | '...')[], className: string) => (
    <ul
      className={`items-center justify-center bg-white dark:bg-gray-800 rounded-md shadow-sm px-1 sm:px-3 py-1 gap-1 ${className}`}
    >
      {pages.map((page, index) =>
        page === '...' ? (
          <li
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="w-8 h-11 flex items-center justify-center text-gray-400"
          >
            ...
          </li>
        ) : (
          <li key={page}>
            <button
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={currentPage === page ? 'page' : undefined}
              aria-label={`Page ${page}`}
              className={`w-11 h-11 rounded flex items-center justify-center text-sm font-bold transition-colors duration-150 ${
                currentPage === page
                  ? 'bg-brand-600 text-white dark:bg-brand-400 dark:text-gray-950'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {page}
            </button>
          </li>
        ),
      )}
    </ul>
  );

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-1 sm:gap-2 mt-12 mb-8"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={arrowClasses(currentPage === 1)}
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {renderPages(getMobilePages(currentPage, totalPages), 'flex sm:hidden')}
      {renderPages(getDesktopPages(currentPage, totalPages), 'hidden sm:flex')}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={arrowClasses(currentPage === totalPages)}
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>
    </nav>
  );
};

export default Pagination;
