import type { CSSProperties } from 'react';
import { roadmapItems, roadmapContent } from '@/constants/aboutUs/roadmap';
import { cn } from '@/lib/utils';

/** Per-step accent, keyed by the colour in `stepColor` (e.g. bg-red-500). */
const ACCENTS: Record<string, { dot: string; label: string; hover: string }> = {
  red: {
    dot: 'bg-red-500',
    label: 'text-red-600 dark:text-red-400',
    hover: 'hover:border-red-300 dark:hover:border-red-500/50',
  },
  purple: {
    dot: 'bg-purple-500',
    label: 'text-purple-600 dark:text-purple-400',
    hover: 'hover:border-purple-300 dark:hover:border-purple-500/50',
  },
  blue: {
    dot: 'bg-blue-500',
    label: 'text-blue-600 dark:text-blue-400',
    hover: 'hover:border-blue-300 dark:hover:border-blue-500/50',
  },
};

const accentFor = (stepColor?: string) =>
  ACCENTS[/bg-(\w+)-/.exec(stepColor ?? '')?.[1] ?? ''] ?? ACCENTS.blue;

const stepLabel = (index: number) =>
  `Step ${String(index + 1).padStart(2, '0')}`;

const card =
  'rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-colors duration-200 dark:border-gray-700 dark:bg-gray-800';

const Node = ({ index, className }: { index: number; className?: string }) => {
  const accent = accentFor(roadmapItems[index].stepColor);
  return (
    <span
      aria-hidden="true"
      className={cn(
        'z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white shadow-sm ring-4 ring-white dark:ring-gray-900',
        accent.dot,
        className,
      )}
    >
      {index + 1}
    </span>
  );
};

const CardBody = ({ index }: { index: number }) => {
  const item = roadmapItems[index];
  const accent = accentFor(item.stepColor);
  return (
    <>
      <p
        className={cn(
          'mb-1 text-xs font-semibold tracking-wider uppercase',
          accent.label,
        )}
      >
        {stepLabel(index)}
      </p>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {item.title}
      </h3>
      {item.description && (
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          {item.description}
        </p>
      )}
    </>
  );
};

/** Spine with soft ends, fading red → purple → blue like the step dots. */
const spine =
  'absolute top-0 bottom-0 w-0.5 bg-linear-to-b from-red-300 via-purple-300 to-blue-300 mask-t-from-85% mask-b-from-85% dark:from-red-500/50 dark:via-purple-500/50 dark:to-blue-500/50';

const RoadmapSection = () => (
  <section
    id={roadmapContent.sectionId}
    className="w-full bg-white py-16 md:py-24 dark:bg-gray-900"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Section header */}
      <div data-reveal className="mb-12 text-center md:mb-16">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          <span className="font-medium text-blue-600 dark:text-blue-400">
            {roadmapContent.title.prefix}
          </span>{' '}
          <span className="font-medium text-red-600 dark:text-red-400">
            {roadmapContent.title.highlight}
          </span>
        </h2>

        <p className="mx-auto max-w-3xl text-base text-gray-600 sm:text-lg dark:text-gray-300">
          {roadmapContent.description}
        </p>
      </div>

      {/* Desktop: a tight zig-zag. Each card overlaps the previous one
          vertically and reaches the spine with a short connector. */}
      <div className="relative hidden md:block">
        <div className={cn(spine, 'left-1/2 -translate-x-1/2')} />

        <ol className="relative py-6">
          {roadmapItems.map((item, index) => {
            const left = index % 2 === 0;
            return (
              <li
                key={item.title}
                data-reveal
                style={{ '--i': index } as CSSProperties}
                className={cn(
                  'relative w-1/2',
                  left ? 'pr-14' : 'ml-auto pl-14',
                  index > 0 && '-mt-12',
                )}
              >
                {/* Connector from card to spine */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-11 h-px w-14 bg-gray-300 dark:bg-gray-600',
                    left ? 'right-0' : 'left-0',
                  )}
                />
                <Node
                  index={index}
                  className={cn(
                    'absolute top-6',
                    left
                      ? 'right-0 translate-x-1/2'
                      : 'left-0 -translate-x-1/2',
                  )}
                />
                <div className={cn(card, accentFor(item.stepColor).hover)}>
                  <CardBody index={index} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile: single column along a left spine */}
      <div className="relative md:hidden">
        <div className={cn(spine, 'left-5')} />
        <ol className="relative flex flex-col gap-6 py-4">
          {roadmapItems.map((item, index) => (
            <li key={item.title} data-reveal className="flex items-start gap-4">
              <Node index={index} className="relative mt-4 shrink-0" />
              <div className={cn(card, 'min-w-0 flex-1')}>
                <CardBody index={index} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default RoadmapSection;
