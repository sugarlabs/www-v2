import type { BannerVariant } from '@/constants/Banner';

/**
 * Colours for each banner slide: a soft tinted band (the original banner's
 * colour fade, toned down), an icon tile and a solid button.
 */
export const bannerVariants: Record<
  BannerVariant,
  { band: string; icon: string; button: string }
> = {
  primary: {
    band: 'bg-linear-to-r from-blue-50 to-indigo-100 dark:from-blue-500/10 dark:to-indigo-500/15',
    icon: 'bg-blue-700 text-white',
    button: 'bg-blue-700 hover:bg-blue-800 text-white',
  },
  success: {
    band: 'bg-linear-to-r from-green-50 to-emerald-100 dark:from-green-500/10 dark:to-emerald-500/15',
    icon: 'bg-emerald-700 text-white',
    button: 'bg-emerald-700 hover:bg-emerald-800 text-white',
  },
  warning: {
    band: 'bg-linear-to-r from-amber-50 to-orange-100 dark:from-amber-500/10 dark:to-orange-500/15',
    icon: 'bg-amber-600 text-white',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  sale: {
    band: 'bg-linear-to-r from-purple-50 to-fuchsia-100 dark:from-purple-500/10 dark:to-fuchsia-500/15',
    icon: 'bg-purple-700 text-white',
    button: 'bg-purple-700 hover:bg-purple-800 text-white',
  },
  info: {
    band: 'bg-linear-to-r from-cyan-50 to-sky-100 dark:from-cyan-500/10 dark:to-sky-500/15',
    icon: 'bg-cyan-700 text-white',
    button: 'bg-cyan-700 hover:bg-cyan-800 text-white',
  },
};
