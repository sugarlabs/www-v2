import { useEffect, useRef, useState } from 'react';
import {
  navigationSections,
  navigationConfig,
  navigationStyles,
} from '@/constants/aboutUs/navigation';

/**
 * In-page section nav for the About page. The active section is tracked with a
 * single IntersectionObserver (no scroll listener or layout reads per scroll):
 * a section is current while it crosses a band just under the fixed header.
 */
const NavigationLinks = () => {
  const [activeSection, setActiveSection] = useState(
    navigationConfig.defaultActiveSection,
  );
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = navigationSections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = navigationSections.find(({ id }) => visible.has(id));
        if (current) setActiveSection(current.id);
      },
      { rootMargin: '-160px 0px -50% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    setActiveSection(sectionId);

    // Measured once per click, not per scroll frame.
    const headerHeight =
      document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    const nav = navRef.current;
    const navHeight =
      nav && getComputedStyle(nav).position === 'sticky'
        ? nav.getBoundingClientRect().height
        : 0;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top:
        element.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        navHeight -
        navigationConfig.scrollOffset,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <nav
      ref={navRef}
      aria-label="About page sections"
      className={navigationStyles.container}
    >
      <ul className={navigationStyles.list}>
        {navigationSections.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`${navigationStyles.button.base} ${
                  isActive
                    ? navigationStyles.button.active
                    : navigationStyles.button.inactive
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`${navigationStyles.indicator.base} ${
                    isActive
                      ? navigationStyles.indicator.active
                      : navigationStyles.indicator.inactive
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavigationLinks;
