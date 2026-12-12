import React, { useEffect, useId, useRef } from 'react';
import toast from 'react-hot-toast';
interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  title: string;
  excerpt?: string;
}

const shareOptions = [
  {
    name: 'Copy Link',
    action: async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        toast.error(
          'Could not copy the link. Select and copy it from the dialog.',
        );
        return;
      }
      toast.success('Link copied to clipboard!', {
        duration: 3000,
        icon: null,
        position: 'top-right',
        style: {
          background: 'var(--toast-bg, #ffffff)',
          color: 'var(--toast-text, #000000)',
          border: '1px solid var(--toast-border, #000000)',
          fontWeight: '500',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        },
      });
    },
    icon: (
      <svg
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M10 14L21 3m0 0v7m0-7h-7" />
        <path d="M21 14v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h7" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    action: (url: string, title: string) => {
      window.open(
        `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
        '_blank',
      );
    },
    icon: (
      <img
        src="/assets/social/x.svg"
        alt=""
        width={20}
        height={20}
        className="dark:invert"
      />
    ),
  },
  {
    name: 'Facebook',
    action: (url: string) => {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        '_blank',
      );
    },
    icon: (
      <img src="/assets/social/facebook.svg" alt="" width={20} height={20} />
    ),
  },
  {
    name: 'WhatsApp',
    action: (url: string, title: string) => {
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`,
        '_blank',
      );
    },
    icon: (
      <img src="/assets/social/whatsapp.svg" alt="" width={20} height={20} />
    ),
  },
  {
    name: 'LinkedIn',
    action: (url: string, title: string) => {
      window.open(
        `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
        '_blank',
      );
    },
    icon: (
      <img src="/assets/social/linkedin.svg" alt="" width={20} height={20} />
    ),
  },
  {
    name: 'Mastodon',
    action: (url: string, title: string) => {
      window.open(
        `https://mastodon.social/share?text=${encodeURIComponent(title + ' ' + url)}`,
        '_blank',
      );
    },
    icon: (
      <img src="/assets/social/mastodon.svg" alt="" width={20} height={20} />
    ),
  },
];

const ShareModal: React.FC<ShareModalProps> = ({
  open,
  onClose,
  url,
  title,
  excerpt,
}) => {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscKey);
    return () => {
      window.removeEventListener('keydown', handleEscKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleWebShare = () => {
    if (navigator.share) {
      // Rejects with AbortError when the user dismisses the share sheet.
      navigator.share({ title, text: excerpt, url }).catch(() => {});
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-sm mx-auto bg-linear-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 rounded-md shadow-lg p-7 border border-blue-100 dark:border-gray-700"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-300 rounded-full cursor-pointer transition-colors duration-150"
          onClick={onClose}
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h3
          id={titleId}
          className="text-xl font-bold mb-4 text-blue-700 dark:text-blue-300 text-center"
        >
          Share this post
        </h3>
        <div className="mb-5 text-xs text-gray-700 bg-gray-50 border border-gray-100 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-700 rounded px-3 py-2 break-all text-center select-all">
          {url}
        </div>
        <div className="flex flex-col gap-3">
          {typeof navigator.share === 'function' && (
            <button
              type="button"
              onClick={handleWebShare}
              className="w-full min-h-11 py-2 px-4 rounded bg-blue-600 text-white text-base font-semibold hover:bg-blue-700 shadow-sm transition-colors duration-150 cursor-pointer"
            >
              Share via Device...
            </button>
          )}
          {shareOptions.map((opt) => (
            <button
              key={opt.name}
              type="button"
              onClick={() => opt.action(url, title)}
              className="w-full min-h-11 flex items-center gap-3 py-2 px-4 rounded border border-gray-200 bg-white hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors duration-150 cursor-pointer text-base text-gray-700 dark:text-gray-200 font-medium"
            >
              <span className="flex-shrink-0">{opt.icon}</span>
              <span className="flex-1 text-left">{opt.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
