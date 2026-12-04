import { useRef } from 'react';

/**
 * Returns a ref and a function that scrolls it into view (used when a
 * platform card is picked). No scroll listeners involved.
 */
export function useScroll() {
  const stepsRef = useRef<HTMLDivElement | null>(null);
  const scrollToSteps = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    stepsRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };
  return { stepsRef, scrollToSteps };
}

export default useScroll;
