import type { CSSProperties } from 'react';
import { developerLinks } from '@/constants/VolunteerAndDev/Links';
import { ArrowRight } from 'lucide-react';

const DeveloperLinks = () => (
  <div className="py-10">
    <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 md:grid-cols-2">
      {developerLinks.map((link, index) => (
        <li
          key={link.name}
          data-reveal
          style={{ '--i': index } as CSSProperties}
        >
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-center justify-between gap-4 rounded-md border border-gray-200 bg-white px-5 py-4 transition-colors duration-150 hover:border-red-300 focus-visible:border-red-300 md:px-6 md:py-5 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-red-400/60 dark:focus-visible:border-red-400/60"
          >
            <span className="flex flex-1 items-center gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded bg-gray-100 dark:bg-gray-200">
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
              <span className="text-base font-medium text-gray-800 transition-colors duration-150 group-hover:text-red-600 group-focus-visible:text-red-600 md:text-lg dark:text-gray-100 dark:group-hover:text-red-400 dark:group-focus-visible:text-red-400">
                {link.name}
              </span>
            </span>
            <ArrowRight
              size={18}
              className="flex-shrink-0 text-gray-400 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-red-600 group-focus-visible:text-red-600 dark:text-gray-500 dark:group-hover:text-red-400"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default DeveloperLinks;
