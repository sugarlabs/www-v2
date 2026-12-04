import { Marquee } from '@/components/magicui/Marquee';
import { tryMoreActivities } from '@/constants/TryMore3D';

/** Four dense columns (each holds half the list) for the tilted marquee. */
const half = Math.ceil(tryMoreActivities.length / 2);
const firstHalf = tryMoreActivities.slice(0, half);
const secondHalf = tryMoreActivities.slice(half);
const columns = [
  firstHalf,
  secondHalf,
  firstHalf.slice().reverse(),
  secondHalf.slice().reverse(),
];

const ACTIVITIES_URL = 'https://v4.activities.sugarlabs.org/';

const ActivityTile = ({
  img,
  title,
  description,
  buttonText,
}: {
  img: string;
  title: string;
  description: string;
  buttonText: string;
}) => (
  <figure className="flex w-36 flex-col items-center overflow-hidden rounded-xl border border-gray-950/10 bg-gray-950/[.01] p-4 text-center transition-colors duration-200 hover:bg-gray-950/5 dark:border-gray-50/10 dark:bg-gray-50/10 dark:hover:bg-gray-50/15">
    <img
      className="mb-2 h-12 w-12"
      alt=""
      src={img}
      width={48}
      height={48}
      loading="lazy"
      decoding="async"
    />
    <figcaption className="text-lg font-semibold text-gray-900 dark:text-white">
      {title}
    </figcaption>
    <p className="text-xs font-medium text-gray-600 dark:text-white/50">
      {description}
    </p>
    {/* The marquee repeats every card, so these stay out of the tab order;
        the "Go to Sugar Activity page" link is the keyboard route. */}
    <a
      href={ACTIVITIES_URL}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      className="mt-4 rounded-lg border border-gray-950 px-3 py-1 text-sm font-medium text-gray-900 transition-colors duration-150 hover:bg-gray-950 hover:text-white dark:border-gray-50 dark:text-white dark:hover:bg-gray-50 dark:hover:text-gray-900"
    >
      {buttonText}
    </a>
  </figure>
);

export function TryMore() {
  return (
    <section className="bg-linear-to-b from-[#F5DDC8] to-white dark:from-ember-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
        {/* Left Side Content */}
        <div data-reveal className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#975555] dark:text-red-400">
            Check out the <br className="hidden lg:block" />
            remaining hundreds <br className="hidden lg:block" />
            of activities!
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-700 dark:text-gray-300">
            Important: Please know that in order to install and try them, you
            need to be running the Sugar Desktop Environment. If you don&apos;t
            have that already, please reconsider your other options to explore
            Sugar. Try Sugar!
          </p>
          <a
            href="https://v4.activities.sugarlabs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded hover:bg-indigo-700 transition-colors duration-150"
          >
            Go to Sugar Activity page
          </a>
        </div>

        {/* Mobile/tablet: one horizontal row */}
        <div
          aria-hidden="true"
          className="lg:hidden w-full overflow-hidden mask-r-from-80% mask-l-from-80%"
        >
          <Marquee pauseOnHover className="[--duration:50s]">
            {tryMoreActivities.map((activity) => (
              <ActivityTile key={activity.title} {...activity} />
            ))}
          </Marquee>
        </div>

        {/* Desktop: four vertical marquees, tilted in 3D (the original look) */}
        <div
          aria-hidden="true"
          data-marquee-viewport
          className="hidden lg:flex relative w-1/2 h-[30rem] items-center justify-center overflow-hidden [perspective:300px] mask-t-from-85% mask-b-from-85%"
        >
          <div
            className="flex gap-4"
            style={{
              transform: 'rotateX(10deg) rotateY(-5deg) rotateZ(10deg)',
            }}
          >
            {columns.map((column, c) => (
              <Marquee
                key={c}
                vertical
                reverse={c === 1 || c === 2}
                pauseOnHover
                repeat={4}
                className="[--duration:20s]"
              >
                {column.map((activity) => (
                  <ActivityTile key={activity.title} {...activity} />
                ))}
              </Marquee>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
