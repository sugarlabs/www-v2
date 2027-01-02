import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  /** Scroll right-to-left (default) or left-to-right. */
  reverse?: boolean;
  /** Pause while hovered or while a child has keyboard focus. */
  pauseOnHover?: boolean;
  vertical?: boolean;
  /**
   * How many copies of the content to render. Two is enough for a seamless
   * loop as long as one copy is at least as wide as the viewport.
   */
  repeat?: number;
}

/**
 * CSS-only marquee. It animates `transform` only (compositor thread), and
 * pauses itself whenever it is scrolled out of view or the tab is hidden,
 * so an off-screen marquee costs nothing.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = false,
  vertical = false,
  repeat = 2,
}: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Inside a 3D-transformed parent the observer can't see the element
    // itself, so a wrapper can opt in as the visibility target.
    const el = ref.current?.closest('[data-marquee-viewport]') ?? ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '100px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        'group flex overflow-hidden [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            'flex shrink-0 justify-around [gap:var(--gap)] will-change-transform',
            vertical
              ? 'animate-marquee-vertical flex-col'
              : 'animate-marquee flex-row',
            reverse && '[animation-direction:reverse]',
            pauseOnHover &&
              'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]',
            !visible && '[animation-play-state:paused]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
