import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded font-semibold transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 dark:bg-brand-400 dark:text-gray-950 dark:hover:bg-brand-300',
  secondary:
    'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
  ghost:
    'text-brand-600 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-gray-800',
};

const sizes: Record<ButtonSize, string> = {
  md: 'px-4 text-sm',
  lg: 'px-6 text-base',
};

/** Class string for anything that should look like a button. */
export const buttonClasses = (
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
) => cn(base, variants[variant], sizes[size], className);

/** Standard bordered card. Add `interactive` for clickable cards. */
export const cardClasses = (interactive = false, className?: string) =>
  cn(
    'rounded-md border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800',
    interactive &&
      'transition-colors duration-150 hover:border-brand-300 dark:hover:border-brand-400',
    className,
  );
