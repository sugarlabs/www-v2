import React from 'react';
import { Link } from 'react-router-dom';

interface TryCardProps {
  title: string;
  description: string;
  tryNowText: string;
  tryNowHref: string;
  learnMoreText: string;
  learnMoreHref: string;
  imagePath: string;
  /** Gradient background classes for the primary button. */
  gradientClass?: string;
}

interface ActivityCardProps {
  title: string;
  description: string;
  icon: string;
  buttonText: string;
  href: string;
  version?: string;
}

const versionBadge: Record<string, string> = {
  v4: 'bg-pink-100 text-pink-700 dark:bg-pink-500/10 dark:text-pink-300',
  v3: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300',
};

/** Light sheen that sweeps across a button on hover. */
const sheen =
  'relative overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[150%] before:skew-x-[45deg] before:transition-transform before:duration-700 hover:before:translate-x-[150%]';

export const ActivityCard: React.FC<ActivityCardProps> = ({
  title,
  description,
  icon,
  buttonText,
  href,
  version,
}) => (
  <div className="group flex h-full flex-col items-center rounded-xl border border-transparent bg-white p-4 text-center shadow-lg transition-shadow duration-300 hover:shadow-xl sm:rounded-3xl sm:p-6 md:p-8 dark:border-gray-700 dark:bg-gray-800">
    <img
      src={icon}
      alt=""
      width={96}
      height={96}
      loading="lazy"
      decoding="async"
      className="mb-3 h-16 w-16 sm:mb-4 sm:h-20 sm:w-20 md:h-24 md:w-24"
    />
    <h3 className="mb-1 text-xl font-bold text-gray-900 sm:mb-2 sm:text-2xl md:text-3xl dark:text-white">
      {title}
    </h3>

    {version && (
      <p
        className={`mb-1 inline-block rounded-full px-4 py-1 text-xs font-medium sm:mb-2 sm:text-sm ${
          versionBadge[version] ??
          'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
        }`}
      >
        {version}
      </p>
    )}

    <p className="mb-4 grow text-sm text-gray-600 sm:mb-6 sm:text-base dark:text-gray-400">
      {description}
    </p>

    <a
      href={href}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-gray-900 px-4 py-2 text-sm font-semibold text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white sm:px-6 sm:py-3 sm:text-base md:text-lg dark:border-gray-200 dark:text-white dark:hover:bg-gray-200 dark:hover:text-black"
    >
      {buttonText}
    </a>
  </div>
);

export const TryCard: React.FC<TryCardProps> = ({
  title,
  description,
  tryNowText,
  tryNowHref,
  learnMoreText,
  learnMoreHref,
  imagePath,
  gradientClass,
}) => (
  <div className="group mx-auto h-full w-full overflow-hidden rounded-xl border border-transparent bg-white shadow-[rgba(13,38,76,0.19)_0px_9px_20px] transition-shadow duration-500 hover:shadow-[rgba(13,38,76,0.25)_0px_12px_28px] sm:rounded-2xl md:rounded-3xl dark:border-gray-700 dark:bg-gray-800">
    <div className="flex h-full flex-col p-4 sm:p-5 md:p-6">
      <div className="flex flex-1 flex-col space-y-3 sm:space-y-4">
        <div className="w-full flex-1 space-y-2 text-center sm:space-y-3">
          <h3 className="bg-linear-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-lg leading-tight font-black text-transparent sm:text-xl dark:from-gray-100 dark:via-gray-200 dark:to-gray-400">
            {title}
          </h3>
          <p className="mx-auto text-xs leading-relaxed font-medium tracking-wide text-gray-500 sm:text-sm dark:text-gray-400">
            {description}
          </p>
        </div>

        <div className="flex w-full flex-col items-center space-y-2 pt-1 sm:pt-3">
          <a
            href={tryNowHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl text-center sm:rounded-2xl px-3 py-2 text-xs font-bold text-white transition-shadow duration-500 hover:shadow-lg sm:px-4 sm:py-2.5 sm:text-sm md:px-5 md:py-3 ${sheen} before:bg-white/20 ${
              gradientClass ||
              'bg-linear-to-br from-blue-600 via-blue-700 to-blue-800'
            }`}
          >
            <span className="relative">{tryNowText}</span>
          </a>
          <Link
            to={learnMoreHref}
            className={`inline-flex min-h-11 w-full items-center justify-center rounded-xl text-center sm:rounded-2xl border-[1.5px] border-gray-100 bg-gray-50/80 px-3 py-2 text-xs font-bold text-gray-700 transition-colors duration-500 hover:border-gray-200 hover:bg-gray-100/80 sm:px-4 sm:py-2.5 sm:text-sm md:px-5 md:py-3 dark:border-gray-600 dark:bg-gray-700/80 dark:text-gray-200 dark:hover:border-gray-500 dark:hover:bg-gray-600/80 ${sheen} before:bg-gray-400/20`}
          >
            <span className="relative">{learnMoreText}</span>
          </Link>
        </div>
      </div>

      {/* Image fades in under the buttons */}
      <div className="relative -mx-4 mt-4 -mb-4 overflow-hidden sm:-mx-5 sm:mt-5 sm:-mb-5 md:-mx-6 md:mt-6 md:-mb-6">
        <div className="absolute inset-x-0 top-0 z-10 h-8 bg-linear-to-b from-white via-white/50 to-transparent sm:h-10 md:h-12 dark:from-gray-800 dark:via-gray-800/50" />
        <img
          src={imagePath}
          alt={title}
          width={420}
          height={260}
          loading="lazy"
          decoding="async"
          className="h-36 w-full object-cover sm:h-40 md:h-48"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
      </div>
    </div>
  </div>
);
