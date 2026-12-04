import type { CSSProperties } from 'react';
import { statisticsData } from '@/constants/Stats';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type Stat = (typeof statisticsData)[number];

const [kids, projects, tasks, activities, languages, mentors] = statisticsData;

/** Shared tile surface: neutral, so the colour lives in the numbers. */
const tile =
  'group flex overflow-hidden rounded-xl border border-gray-200 bg-white p-2 transition-colors duration-200 dark:border-gray-700/70 dark:bg-gray-800/50';

/** Colour-only hover: the border takes the stat's own accent (no lift/zoom). */
const HOVER_BORDER: Record<string, string> = {
  green: 'hover:border-green-400 dark:hover:border-green-500/60',
  red: 'hover:border-red-300 dark:hover:border-red-500/60',
  yellow: 'hover:border-yellow-400 dark:hover:border-yellow-500/60',
  blue: 'hover:border-blue-300 dark:hover:border-blue-500/60',
};
const hoverBorder = (stat: Stat) =>
  HOVER_BORDER[/text-(\w+)-/.exec(stat.textColor)?.[1] ?? ''] ?? '';

/*
 * The illustrations are drawn on near-white, so they're multiplied onto one
 * warm peach panel (the site's #F5DDC8 family) and blend in instead of
 * showing as white cut-outs.
 */
const media =
  'relative overflow-hidden rounded-lg bg-[#FBEFE4] transition-colors duration-200 group-hover:bg-[#F8E4D3] dark:bg-[#EADBCD] dark:group-hover:bg-[#F1E2D4]';
const mediaImg =
  'absolute inset-0 h-full w-full object-contain mix-blend-multiply';

/*
 * Bento layout (lg, 4 columns):
 *   kids      kids     projects   tasks
 *   kids      kids     activities activities
 *   languages mentors  mentors    join
 * md (2 columns): kids spans the row, wide tiles keep two columns, and
 * mentors moves after "join" so no cell is left empty.
 */
const Stats = () => (
  <section className="mx-auto max-w-7xl bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8 dark:bg-gray-900">
    <div data-reveal className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
      <h2 className="text-black dark:text-white">
        <span className="font-Caveat text-5xl md:text-6xl">What</span>{' '}
        <span className="font-Pacifico text-4xl text-red-500 md:text-5xl">
          numbers
        </span>{' '}
        <span className="font-Caveat text-5xl md:text-6xl">say for us?</span>
      </h2>

      <p className="mt-3 font-Roboto text-base leading-relaxed text-gray-600 sm:text-lg md:mt-4 md:text-xl dark:text-gray-400">
        Sugar Labs, founded in 2008, has had{' '}
        <span className="italic">an impact on the lives of many</span>. Here are
        some of the statistics we are tracking
      </p>
    </div>

    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4 lg:gap-4">
      {/* Feature tile */}
      <li
        data-reveal
        className={cn(
          tile,
          hoverBorder(kids),
          'flex-col bg-linear-to-br from-[#FDF4EC] to-[#F5DDC8] md:col-span-2 lg:row-span-2 dark:from-gray-800/60 dark:to-gray-800/30',
        )}
      >
        <div className="px-4 pt-5 pb-4 sm:px-6 sm:pt-7">
          <p
            className={cn(
              'font-Caveat text-6xl leading-none font-bold sm:text-7xl',
              kids.textColor,
            )}
          >
            {kids.value}
          </p>
          <h3 className="mt-3 max-w-md font-AnonymousPro text-lg leading-snug text-gray-800 sm:text-xl dark:text-gray-200">
            {kids.title}
          </h3>
        </div>
        <div
          className={cn(
            media,
            'h-56 bg-transparent sm:h-72 lg:h-auto lg:min-h-0 lg:flex-1 dark:bg-[#EADBCD]',
          )}
        >
          <img
            src={kids.imageSrc}
            alt={kids.imageAlt}
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className={mediaImg}
          />
        </div>
      </li>

      <StatTile stat={projects} index={1} />
      <StatTile stat={tasks} index={2} icon />
      <StatTile stat={activities} index={3} wide icon />
      <StatTile stat={languages} index={4} />
      <StatTile
        stat={mentors}
        index={5}
        wide
        className="md:order-last lg:order-none"
      />

      {/* Call to action tile */}
      <li
        data-reveal
        style={{ '--i': 6 } as CSSProperties}
        className="flex flex-col justify-between gap-6 rounded-xl border border-rose-200 bg-linear-to-br from-[#FDF1E8] to-[#F8D3C4] p-6 dark:border-gray-700/70 dark:from-ember-900 dark:to-gray-800/60"
      >
        <div>
          <h3 className="font-Caveat text-4xl leading-none font-bold text-gray-900 dark:text-white">
            Join us and make a{' '}
            <span className="text-red-600 dark:text-red-400">difference</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            These numbers are lives changed through education and technology.
          </p>
        </div>
        <ButtonLink
          href="/volunteer"
          className="self-start bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:text-white dark:hover:bg-red-600"
        >
          Get involved
        </ButtonLink>
      </li>
    </ul>
  </section>
);

const StatTile = ({
  stat,
  index,
  wide = false,
  icon = false,
  className,
}: {
  stat: Stat;
  index: number;
  wide?: boolean;
  /** Icon-style artwork: fit it whole instead of filling the panel. */
  icon?: boolean;
  className?: string;
}) => (
  <li
    data-reveal
    style={{ '--i': index } as CSSProperties}
    className={cn(
      tile,
      hoverBorder(stat),
      wide ? 'flex-col sm:flex-row md:col-span-2' : 'flex-col',
      className,
    )}
  >
    <div
      className={cn(
        media,
        wide ? 'h-36 shrink-0 sm:h-auto sm:w-2/5' : 'h-36 shrink-0',
      )}
    >
      <img
        src={stat.imageSrc}
        alt={stat.imageAlt}
        width={275}
        height={165}
        loading="lazy"
        decoding="async"
        className={cn(mediaImg, icon ? 'p-4' : 'object-cover')}
      />
    </div>
    <div className="flex flex-1 flex-col justify-center px-3 py-4 sm:px-4">
      <p
        className={cn(
          'font-Caveat text-4xl leading-none font-bold whitespace-nowrap',
          stat.textColor,
        )}
      >
        {stat.value}
      </p>
      <h3 className="mt-2 font-AnonymousPro text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {stat.title}
      </h3>
    </div>
  </li>
);

export default Stats;
