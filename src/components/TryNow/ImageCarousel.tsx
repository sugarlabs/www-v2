import type { ReactElement } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CarouselImage {
  src: string;
  alt: string;
}

const arrowClasses =
  'absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-150 hover:bg-black/70';

/**
 * Shared carousel for the TryNow pages and Products. Arrows and dots are
 * rendered with Tailwind through render props (always visible, 44px hit
 * areas), so no global `.carousel` CSS overrides are needed. No autoplay.
 */
export const Slides = ({
  children,
  useKeyboardArrows = false,
}: {
  children: ReactElement[];
  useKeyboardArrows?: boolean;
}) => {
  const multiple = children.length > 1;

  return (
    <Carousel
      showThumbs={false}
      showStatus={false}
      showArrows={multiple}
      showIndicators={multiple}
      infiniteLoop={multiple}
      swipeable={multiple}
      emulateTouch={multiple}
      useKeyboardArrows={multiple && useKeyboardArrows}
      transitionTime={400}
      renderArrowPrev={(onClick, hasPrev, label) =>
        hasPrev && (
          <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className={cn(arrowClasses, 'left-2')}
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
        )
      }
      renderArrowNext={(onClick, hasNext, label) =>
        hasNext && (
          <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className={cn(arrowClasses, 'right-2')}
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        )
      }
      renderIndicator={(onClick, isSelected, index) => (
        <li className="inline-block">
          <button
            type="button"
            onClick={onClick}
            aria-label={`Go to slide ${index + 1} of ${children.length}`}
            aria-current={isSelected}
            className="inline-flex size-11 items-center justify-center"
          >
            <span
              className={cn(
                'block size-2.5 rounded-full shadow ring-1 ring-black/30 transition-colors duration-150',
                isSelected ? 'bg-brand-600' : 'bg-white',
              )}
            />
          </button>
        </li>
      )}
    >
      {children}
    </Carousel>
  );
};

/** Image-only carousel. */
const ImageCarousel = ({
  images,
  imageClassName = 'w-full rounded-md shadow-md',
  priority = false,
}: {
  images: CarouselImage[];
  imageClassName?: string;
  /** Load the first image eagerly (above the fold). */
  priority?: boolean;
}) => (
  <Slides>
    {images.map((image, index) => (
      <img
        key={image.src}
        src={image.src}
        alt={image.alt}
        loading={priority && index === 0 ? 'eager' : 'lazy'}
        fetchPriority={priority && index === 0 ? 'high' : undefined}
        decoding="async"
        className={imageClassName}
      />
    ))}
  </Slides>
);

export default ImageCarousel;
