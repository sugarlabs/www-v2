import { Marquee } from '@/components/magicui/Marquee';
import { tryMoreActivities } from '@/constants/TryMore3D';

/** Four columns for the tilted 3D marquee. */
const COLUMN_COUNT = 4;
const columns = Array.from({ length: COLUMN_COUNT }, (_, c) =>
  tryMoreActivities.filter((_, i) => i % COLUMN_COUNT === c),
);

const ActivityTile = ({
  img,
  title,
  description,
}: {
  img: string;
  title: string;
  description: string;
}) => (
  <figure className="w-36 overflow-hidden rounded-md border p-4 border-gray-950/10 bg-white/60 dark:border-gray-50/10 dark:bg-gray-50/10 flex flex-col items-center text-center">
    <img
      className="w-12 h-12 mb-2"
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
    <p className="text-xs font-medium text-gray-600 dark:text-white/60">
      {description}
    </p>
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
        <div className="lg:hidden w-full overflow-hidden mask-r-from-80% mask-l-from-80%">
          <Marquee pauseOnHover className="[--duration:50s]">
            {tryMoreActivities.map((activity) => (
              <ActivityTile key={activity.title} {...activity} />
            ))}
          </Marquee>
        </div>

        {/* Desktop: four vertical marquees, tilted in 3D (the original look) */}
        <div className="hidden lg:flex relative w-1/2 h-[30rem] items-center justify-center overflow-hidden [perspective:300px] mask-t-from-75% mask-b-from-75% mask-l-from-85% mask-r-from-85%">
          <div
            className="flex gap-4"
            style={{
              transform:
                'translateX(-30px) translateZ(-60px) rotateX(10deg) rotateY(-5deg) rotateZ(10deg)',
            }}
          >
            {columns.map((column, c) => (
              <Marquee
                key={c}
                vertical
                reverse={c % 2 === 1}
                pauseOnHover
                className="[--duration:25s]"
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
