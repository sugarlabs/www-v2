import { useRef, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isDarkTheme, setTheme } from '@/lib/theme';

// Every toggle instance (desktop header + mobile drawer) reads the `dark`
// class on <html>, so they always agree.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
};

/** Sliding sun/moon switch; the theme change itself is a circular reveal. */
const DarkModeToggle = () => {
  const isDark = useSyncExternalStore(subscribe, isDarkTheme);
  const thumbRef = useRef<HTMLSpanElement>(null);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(!isDark, thumbRef.current)}
      className="group relative inline-flex h-11 w-[4.5rem] shrink-0 items-center"
    >
      {/* Track */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-500',
          isDark
            ? 'bg-slate-800 shadow-[0_6px_16px_rgba(30,41,59,0.4)]'
            : 'bg-sky-200 shadow-[0_6px_16px_rgba(186,230,253,0.35)]',
        )}
      >
        <span className="absolute inset-0 bg-linear-to-br from-white/30 via-transparent to-sky-400/20 opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:from-slate-400/10 dark:to-slate-600/10" />
        <Sun
          className={cn(
            'absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2 text-white transition-opacity duration-500',
            isDark ? 'opacity-20' : 'opacity-70',
          )}
        />
        <Moon
          className={cn(
            'absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2 text-white transition-opacity duration-500',
            isDark ? 'opacity-70' : 'opacity-20',
          )}
        />
      </span>

      {/* Soft glow that trails the thumb */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 h-7 w-7 rounded-full blur-md transition-[transform,background-color,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          isDark
            ? 'translate-x-[2.625rem] bg-indigo-400 opacity-30 group-hover:opacity-50'
            : 'translate-x-1 bg-amber-400 opacity-30 group-hover:opacity-50',
        )}
      />

      {/* Thumb: springs across with a slight overshoot */}
      <span
        ref={thumbRef}
        aria-hidden="true"
        className={cn(
          'relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
          isDark
            ? 'translate-x-[2.625rem] shadow-[0_3px_12px_rgba(129,140,248,0.5),0_1px_4px_rgba(0,0,0,0.2)]'
            : 'translate-x-1 shadow-[0_3px_12px_rgba(251,191,36,0.5),0_1px_4px_rgba(0,0,0,0.1)]',
        )}
      >
        <Sun
          className={cn(
            'absolute h-4 w-4 text-amber-500 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            isDark
              ? 'scale-30 rotate-[360deg] opacity-0 blur-[2px]'
              : 'scale-100 rotate-0 opacity-100 drop-shadow-[0_0_6px_rgba(245,158,11,0.5)] group-hover:rotate-[30deg]',
          )}
        />
        <Moon
          className={cn(
            'absolute h-4 w-4 text-indigo-400 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            isDark
              ? 'scale-100 rotate-0 opacity-100 drop-shadow-[0_0_6px_rgba(129,140,248,0.5)]'
              : 'scale-30 -rotate-[360deg] opacity-0 blur-[2px]',
          )}
        />
      </span>
    </button>
  );
};

export default DarkModeToggle;
