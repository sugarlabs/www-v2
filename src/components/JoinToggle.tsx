import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  cn(
    'inline-flex min-h-11 items-center leading-none text-4xl font-extralight transition-colors duration-150 md:text-6xl',
    isActive
      ? 'text-red-500 dark:text-red-400'
      : 'text-gray-300 hover:text-gray-500 dark:text-gray-600 dark:hover:text-gray-400',
  );

const JoinToggle = () => (
  <div className="w-full pt-12 md:pt-20">
    <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center font-Oswald md:justify-between">
      {/* Left side: JOIN */}
      <div className="flex w-full justify-center pr-0 md:w-1/2 md:justify-end md:pr-12">
        <h1 className="text-center text-6xl font-extralight tracking-tight md:text-right md:text-8xl lg:text-9xl">
          JOIN
        </h1>
      </div>

      {/* Right side: Volunteer and Development, stacked */}
      <nav
        aria-label="Ways to join"
        className="mt-6 flex w-full flex-col items-center justify-center gap-3 md:mt-0 md:w-1/2 md:items-start md:gap-4 md:pl-4"
      >
        <NavLink to="/volunteer" className={linkClasses}>
          Volunteer
        </NavLink>
        <div className="w-2/3 border-t border-gray-300 md:w-3/4 dark:border-gray-600" />
        <NavLink to="/join-development" className={linkClasses}>
          Development
        </NavLink>
      </nav>
    </div>
  </div>
);

export default JoinToggle;
