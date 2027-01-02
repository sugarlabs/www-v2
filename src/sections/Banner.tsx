import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, type Variants } from 'framer-motion';
import * as m from 'framer-motion/m';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { bannerVariants } from '@/components/Banner/Theme';
import { PromoIcon } from '@/components/Banner/Icon';
import Container from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import type { BannerConfig } from '@/constants/Banner';

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

interface PromoBannerProps {
  bannerConfigs: Record<string, BannerConfig>;
  autoRotateInterval?: number;
}

// 44px hit area, small visible icon.
const controlButton =
  'focus-visible:outline-offset-[-2px] inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-gray-600 transition-colors duration-150 hover:bg-gray-900/5 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white';

const PromoBanner = ({
  bannerConfigs,
  autoRotateInterval = 4000,
}: PromoBannerProps) => {
  const banners = Object.values(bannerConfigs);
  const total = banners.length;
  const shouldRotate = total > 1;

  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(
    () => document.visibilityState === 'visible',
  );
  const ref = useRef<HTMLElement>(null);

  // Pause while the banner is scrolled off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [dismissed]);

  // Pause while the tab is in the background.
  useEffect(() => {
    const onChange = () =>
      setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  const paused = hovered || focused || !inView || !pageVisible;

  // Keyed on the index so a manual change restarts the countdown.
  useEffect(() => {
    if (!shouldRotate || paused || dismissed) return;
    const id = window.setTimeout(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % total);
    }, autoRotateInterval);
    return () => window.clearTimeout(id);
  }, [index, paused, dismissed, shouldRotate, total, autoRotateInterval]);

  if (dismissed || total === 0) return null;

  const current = banners[index];
  const styles = bannerVariants[current.variant ?? 'info'];

  const go = (delta: number) => {
    setDirection(delta > 0 ? 1 : -1);
    setIndex((i) => (i + delta + total) % total);
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Announcements"
      className="relative overflow-hidden border-b border-gray-200 dark:border-gray-800"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      {/* Each slide's colour band crossfades underneath. */}
      {banners.map((banner, i) => (
        <div
          key={banner.title}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            bannerVariants[banner.variant ?? 'info'].band
          } ${i === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}

      <Container className="relative flex items-center gap-6 py-3">
        {/* Full slide: the old message leaves one side while the new one
            comes in from the other (direction follows next/previous). */}
        <div className="grid min-w-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <m.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
              className="col-start-1 row-start-1 flex flex-col gap-3 md:flex-row md:items-center md:gap-6"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded ${styles.icon}`}
                >
                  <PromoIcon name={current.icon ?? 'info'} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 md:truncate dark:text-gray-100">
                    {current.title}
                  </p>
                  {current.description && (
                    <p className="line-clamp-3 text-sm text-gray-700 md:line-clamp-1 dark:text-gray-300">
                      {current.description}
                    </p>
                  )}
                </div>
              </div>
              {current.buttonText && current.buttonLink && (
                <ButtonLink
                  href={current.buttonLink}
                  className={`self-start whitespace-nowrap md:self-auto ${styles.button}`}
                >
                  {current.buttonText}
                </ButtonLink>
              )}
              {/* Phones: keep a bottom row for the controls even without a button */}
              {!(current.buttonText && current.buttonLink) && (
                <div aria-hidden="true" className="h-11 md:hidden" />
              )}
            </m.div>
          </AnimatePresence>
        </div>

        {/* Phones: controls sit in the bottom row beside the button, so the
            text above can use the full width. */}
        <div className="absolute right-2 bottom-3 flex shrink-0 items-center sm:right-4 md:static md:-mr-2">
          {shouldRotate && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className={controlButton}
                aria-label="Previous announcement"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-10 text-center text-xs font-medium text-gray-700 tabular-nums dark:text-gray-300">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                className={controlButton}
                aria-label="Next announcement"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className={controlButton}
            aria-label="Dismiss announcements"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
};

export default PromoBanner;
