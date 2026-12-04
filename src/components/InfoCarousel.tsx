import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import type { ImageConfig } from '@/constants/Info';

/**
 * Mobile-only image carousel for the home page. Split out so the carousel
 * library and its CSS load in their own chunk instead of the entry bundle.
 */
const InfoCarousel = ({ items }: { items: [string, ImageConfig][] }) => (
  <Carousel
    showThumbs={false}
    showStatus={false}
    infiniteLoop
    transitionTime={300}
    className="rounded-md overflow-hidden"
    swipeable
    emulateTouch
  >
    {items.map(([key, image]) => (
      <div key={key} className="relative">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="w-full h-48 sm:h-64 object-cover"
          loading="lazy"
          decoding="async"
        />
        {image.caption && (
          <div
            className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 
                   to-transparent p-3 sm:p-4 pb-8"
          >
            <p className="text-white font-normal text-sm sm:text-base">
              {image.caption}
            </p>
          </div>
        )}
      </div>
    ))}
  </Carousel>
);

export default InfoCarousel;
