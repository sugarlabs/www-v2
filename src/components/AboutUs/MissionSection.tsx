import type React from 'react';
import { content } from '@/constants/aboutUs/mission';

const MissionSection = () => {
  return (
    <section
      id={content.sectionId}
      className="w-full bg-white py-16 md:py-24 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="mb-12 text-center md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-800 sm:text-4xl dark:text-gray-200">
            <span className="font-medium text-blue-900 dark:text-blue-400">
              {content.title.prefix}
            </span>{' '}
            <span className="font-medium text-red-600 dark:text-red-400">
              {content.title.highlighted}
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
          {/* Main image */}
          <div data-reveal className="order-2 w-full lg:order-1 lg:w-1/2">
            <div className="overflow-hidden rounded-md shadow-lg">
              <img
                src={content.images.main.src}
                alt={content.images.main.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text content */}
          <div
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
            className="order-1 w-full text-gray-700 lg:order-2 lg:w-1/2 dark:text-gray-300"
          >
            <div className="space-y-6">
              {content.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {content.images.gallery.map((img) => (
                <div
                  key={img.src}
                  className="aspect-video overflow-hidden rounded-md shadow-md"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
