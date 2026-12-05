export interface NavigationSection {
  id: string;
  label: string;
}

export const navigationSections: NavigationSection[] = [
  { id: 'mission', label: 'Our Mission' },
  { id: 'principles', label: 'Our Principles' },
  { id: 'goals', label: 'Our Goals' },
  { id: 'projects', label: 'Our Projects' },
  { id: 'roadmap', label: 'Our Roadmap' },
];

export const navigationConfig = {
  /** Extra gap (px) left above a section after jumping to it. */
  scrollOffset: 20,
  defaultActiveSection: 'mission',
};

export const navigationStyles = {
  container:
    'md:sticky md:top-24 z-40 mt-6 rounded-md border border-gray-200 bg-white/95 p-2 shadow-sm md:p-3 dark:border-gray-700 dark:bg-gray-800/95',
  list: 'relative flex gap-2 overflow-x-auto md:flex-wrap md:justify-center md:gap-8 md:overflow-visible',
  button: {
    base: 'inline-flex min-h-11 items-center whitespace-nowrap px-4 rounded transition-colors duration-150 text-sm md:text-base relative cursor-pointer',
    active: 'text-red-600 dark:text-red-400 font-medium',
    inactive:
      'text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400',
  },
  indicator: {
    base: 'absolute bottom-0 left-0 w-full h-0.5 bg-red-500',
    active: '',
    inactive: 'hidden',
  },
};
