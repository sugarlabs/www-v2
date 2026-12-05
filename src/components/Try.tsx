import React, { useState, useRef, TouchEvent, ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TryCard, ActivityCard } from '@/components/TryCard';
import { TryCardData, Activities } from '@/constants/TryCardData';

/**
 * Desktop grid; each card rises in, staggered by position. A short last row
 * is centered instead of leaving an empty gap on the right.
 */
const RevealGrid = ({
  items,
  itemClass = 'md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]',
  className = '',
}: {
  items: ReactNode[];
  itemClass?: string;
  className?: string;
}) => (
  <div className={`hidden md:flex flex-wrap justify-center gap-6 ${className}`}>
    {items.map((item, index) => (
      <div
        key={index}
        data-reveal
        style={{ '--i': index } as React.CSSProperties}
        className={itemClass}
      >
        {item}
      </div>
    ))}
  </div>
);

/** Swipeable one-card-at-a-time carousel shown below the md breakpoint. */
const MobileCarousel = ({ items }: { items: ReactNode[] }) => {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);
  const touchEnd = useRef(0);
  const length = items.length;

  const go = (direction: 'next' | 'prev') =>
    setCurrent((prev) =>
      direction === 'next' ? (prev + 1) % length : (prev - 1 + length) % length,
    );

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStart.current = e.targetTouches[0].clientX;
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStart.current - touchEnd.current;
    if (Math.abs(swipeDistance) > 50) go(swipeDistance > 0 ? 'next' : 'prev');
  };

  const navButton =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#975555]/20 bg-white/70 text-[#975555] backdrop-blur-sm transition-colors duration-150 hover:border-red-300 hover:bg-white hover:text-red-600 active:bg-red-50 dark:border-white/10 dark:bg-gray-800/70 dark:text-rose-300 dark:hover:border-red-500/50 dark:hover:text-red-400';

  return (
    <div className="md:hidden">
      <div className="relative">
        <div
          className="overflow-hidden touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {items.map((item, index) => (
              <div
                key={index}
                className="w-full shrink-0 px-2"
                aria-hidden={index !== current}
                inert={index !== current}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls sit below the card so they never cover its content */}
      <div className="mt-4 flex items-center justify-between gap-3 px-2">
        <button
          type="button"
          onClick={() => go('prev')}
          className={navButton}
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* min-w-0 lets the dots squeeze on very narrow phones instead of
            pushing the next arrow off-screen. */}
        <div className="flex min-w-0 flex-col items-center">
          <div className="flex max-w-full items-center">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                className="flex min-h-11 w-6 min-w-0 shrink items-center justify-center"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index}
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ease-out ${
                    current === index
                      ? 'w-6 bg-red-500 dark:bg-rose-400'
                      : 'w-1.5 bg-[#975555]/25 dark:bg-rose-300/25'
                  }`}
                />
              </button>
            ))}
          </div>
          <span
            className="-mt-2 font-mono text-[11px] tracking-widest text-[#975555]/70 tabular-nums dark:text-rose-300/60"
            aria-live="polite"
          >
            {String(current + 1).padStart(2, '0')} /{' '}
            {String(length).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={() => go('next')}
          className={navButton}
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

const TryHeader = ({
  highlight,
  rest,
  quote,
  children,
  as: Heading = 'h2',
}: {
  as?: 'h1' | 'h2';
  highlight: string;
  rest: string;
  quote: string;
  children: ReactNode;
}) => (
  <header data-reveal className="space-y-3 sm:space-y-4 md:space-y-6">
    <Heading className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold flex flex-col sm:flex-row items-start sm:items-center">
      <span className="text-white bg-[#975555] px-2 py-1 rounded inline-block">
        {highlight}
      </span>
      <span className="text-black dark:text-white sm:ml-2 mt-1 sm:mt-0">
        {rest}
      </span>
    </Heading>
    <div className="space-y-2 sm:space-y-3 md:space-y-4">
      <p className="text-[#975555] dark:text-rose-300 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
        &quot;{quote}&quot;
      </p>
      <p className="text-xs md:text-sm italic text-gray-700 dark:text-gray-400">
        {children}
      </p>
    </div>
  </header>
);

/** `headingLevel="h1"` when Try is the page itself (/try-sugar). */
const Try = ({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) => {
  const tryCards = TryCardData.map((card) => (
    <TryCard key={card.title} {...card} />
  ));
  const activityCards = Activities.map((activity) => (
    <ActivityCard key={activity.title} {...activity} />
  ));

  return (
    <div className="bg-[#F6DEC9] dark:bg-ember-950 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        <TryHeader
          as={headingLevel}
          highlight="EXPERIENCE"
          rest="SUGAR"
          quote="Our educational tools can be experienced in a number of ways. Try the ones that are best for you!"
        >
          Whether you enjoy hands-on activities, visual learning, or interactive
          coding, there&apos;s something for everyone. Explore creative tools,
          enhance your problem-solving skills, and make learning more engaging.
        </TryHeader>

        {/* Desktop Grid */}
        <RevealGrid
          items={tryCards}
          itemClass="md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          className="mx-auto max-w-6xl lg:gap-8"
        />
        <div data-reveal>
          <MobileCarousel items={tryCards} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 mt-12 sm:mt-14 md:mt-16">
        <TryHeader
          highlight="ALREADY USING"
          rest="SUGAR?"
          quote="We have many activities for you!"
        >
          The Sugar Learning platform is a complete environment for teaching and
          learning, which includes individual activities. If you&apos;re already
          using the Sugar Desktop Environment, then you can install from the
          activities below, which has links to some of our most popular
          activities.
        </TryHeader>

        {/* Desktop Grid */}
        <RevealGrid
          items={activityCards}
          itemClass="md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          className="mx-auto max-w-6xl lg:gap-8"
        />
        <div data-reveal>
          <MobileCarousel items={activityCards} />
        </div>
      </div>
    </div>
  );
};

export default Try;
