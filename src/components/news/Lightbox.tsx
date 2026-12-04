import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ZoomedImage } from '@/utils/MarkdownRenderer';

interface LightboxProps {
  image: ZoomedImage | null;
  onClose: () => void;
}

/** Full-screen image viewer. Esc, the close button or a backdrop click close it. */
const Lightbox = ({ image, onClose }: LightboxProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.classList.add('overflow-hidden');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Only one focusable element: keep Tab on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('overflow-hidden');
      previouslyFocused?.focus();
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || 'Image preview'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <figure className="flex max-h-full max-w-5xl flex-col items-center">
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[85vh] max-w-full rounded-md object-contain"
        />
        {image.alt && (
          <figcaption className="mt-3 text-center text-sm text-gray-200">
            {image.alt}
          </figcaption>
        )}
      </figure>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors duration-150 hover:bg-black/80"
        aria-label="Close image"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
};

export default Lightbox;
