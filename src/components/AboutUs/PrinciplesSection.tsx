import { Fragment, type CSSProperties } from 'react';
import { principles, principlesContent } from '@/constants/aboutUs/principles';

/** Renders `*word*` in the copy as emphasis instead of literal asterisks. */
const withEmphasis = (text: string) =>
  text
    .split(/\*([^*]+)\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <em key={i}>{part}</em>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );

const PrinciplesSection = () => {
  return (
    <section
      id={principlesContent.sectionId}
      className="w-full bg-white py-16 md:py-24 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div data-reveal className="mb-12 text-center md:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-800 sm:text-4xl dark:text-gray-200">
            <span className="font-medium text-blue-900 dark:text-blue-400">
              {principlesContent.title.prefix}
            </span>{' '}
            <span className="font-medium text-red-600 dark:text-red-400">
              {principlesContent.title.highlight}
            </span>
          </h2>
        </div>

        <div className="mb-16 flex flex-col items-center justify-between gap-12 md:mb-20 lg:flex-row lg:gap-16">
          <div data-reveal className="w-full lg:w-1/2">
            <div className="rounded-md border border-gray-200 bg-gray-50 p-6 shadow-md sm:p-8 dark:border-gray-700 dark:bg-gray-800">
              <p className="text-base leading-relaxed text-gray-700 sm:text-lg dark:text-gray-300">
                {principlesContent.description}
              </p>
            </div>
          </div>

          <div
            data-reveal
            style={{ '--i': 1 } as CSSProperties}
            className="w-full lg:w-1/2"
          >
            <div className="relative overflow-hidden rounded-md shadow-lg">
              <img
                src={principlesContent.featuredImage}
                alt="Our Principles"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full object-cover"
              />
              {/* Scrim so the caption stays readable over the photo. */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-semibold">
                  Our Guiding Principles
                </h3>
                <p className="mt-2 text-sm text-gray-100">
                  Values that drive our organization forward
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {principles.map((principle, index) => (
            <div
              key={principle.id}
              data-reveal
              style={{ '--i': index } as CSSProperties}
              className="flex h-full flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={principle.image}
                  alt={principle.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-grow flex-col bg-linear-to-b from-white to-gray-50 p-6 dark:from-gray-800 dark:to-gray-800/50">
                <h3 className="mb-3 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-800 dark:border-gray-700 dark:text-gray-200">
                  {principle.title}
                </h3>
                <p className="text-base text-gray-700 dark:text-gray-300">
                  {withEmphasis(principle.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
