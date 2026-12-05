import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  developerLinks,
  type DeveloperLink,
} from '@/constants/VolunteerAndDev/Links';

const tileClasses =
  'group flex h-full items-center gap-4 rounded-lg border border-gray-200 bg-white px-5 py-4 transition-colors duration-200 hover:border-red-300 focus-visible:border-red-300 md:px-6 md:py-5 dark:border-gray-700/70 dark:bg-gray-800/50 dark:hover:border-red-500/50';

const TileBody = ({
  link,
  external,
}: {
  link: DeveloperLink;
  external: boolean;
}) => {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FBEFE4] transition-colors duration-200 group-hover:bg-red-100 dark:bg-[#EADBCD] dark:group-hover:bg-red-200">
        <img
          src={link.icon}
          alt=""
          width={20}
          height={20}
          loading="lazy"
          decoding="async"
          className="h-5 w-5"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-gray-900 transition-colors duration-200 group-hover:text-red-600 md:text-lg dark:text-gray-100 dark:group-hover:text-red-400">
          {link.name}
        </span>
        <span className="mt-0.5 block text-sm text-gray-500 dark:text-gray-400">
          {link.description}
        </span>
      </span>
      <Arrow
        className="h-[18px] w-[18px] shrink-0 text-gray-400 transition-colors duration-200 group-hover:text-red-500 dark:text-gray-500"
        aria-hidden="true"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  );
};

/** Two-column link tiles; an odd last tile spans the row instead of leaving a gap. */
const DeveloperLinks = () => (
  <div className="py-10">
    <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
      {developerLinks.map((link, index) => {
        const external = !link.url.startsWith('/');
        const spansRow =
          developerLinks.length % 2 === 1 &&
          index === developerLinks.length - 1;
        return (
          <li
            key={link.name}
            data-reveal
            style={{ '--i': index } as CSSProperties}
            className={cn(spansRow && 'md:col-span-2')}
          >
            {external ? (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={tileClasses}
              >
                <TileBody link={link} external />
              </a>
            ) : (
              <Link to={link.url} className={tileClasses}>
                <TileBody link={link} external={false} />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

export default DeveloperLinks;
