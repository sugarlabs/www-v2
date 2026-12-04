/**
 * Light/dark switching with a circular reveal that grows from the toggle,
 * using the View Transitions API. Browsers without it (and users who prefer
 * reduced motion) get an instant swap.
 *
 * The `dark` class on <html> is the single source of truth; the choice is
 * persisted in localStorage under "theme".
 */
const root = document.documentElement;
const REVEAL_CLASS = 'theme-reveal';
/** Set while going back to light: the dark layer shrinks into the toggle. */
const COLLAPSE_CLASS = 'theme-collapse';
const RING_ID = 'theme-ring';
const THUMB_NAME = 'theme-thumb';

export const isDarkTheme = () => root.classList.contains('dark');

function commit(dark: boolean) {
  root.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Storage unavailable (private mode): theme applies to this visit only.
  }
}

/**
 * Reveal geometry as percentages, not px: Chromium sizes the
 * ::view-transition pseudo-element in device pixels while clip-path lengths
 * are CSS pixels, so px would land at 1/devicePixelRatio of the click point.
 * A circle()'s percentage radius resolves against sqrt(w² + h²) / sqrt(2).
 */
function setRevealOrigin(x: number, y: number): number {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const farthestCorner = Math.max(
    Math.hypot(x, y),
    Math.hypot(w - x, y),
    Math.hypot(x, h - y),
    Math.hypot(w - x, h - y),
  );
  const radiusReference = Math.hypot(w, h) / Math.SQRT2;
  root.style.setProperty('--reveal-x', `${(x / w) * 100}%`);
  root.style.setProperty('--reveal-y', `${(y / h) * 100}%`);
  root.style.setProperty(
    '--reveal-radius',
    `${(farthestCorner / radiusReference) * 100}%`,
  );
  return farthestCorner;
}

/** Fading ring that rides the edge of the circle (same timing). */
function pulseRing(x: number, y: number, r: number, collapse: boolean) {
  let ring = document.getElementById(RING_ID);
  if (!ring) {
    ring = document.createElement('div');
    ring.id = RING_ID;
    ring.setAttribute('aria-hidden', 'true');
    root.appendChild(ring);
  }
  const d = r * 2;
  ring.style.cssText = `left:${x - r}px;top:${y - r}px;width:${d}px;height:${d}px;`;
  ring.className = '';
  void ring.offsetWidth; // restart the animation
  ring.className = collapse ? 'theme-ring--in' : 'theme-ring--out';
}

export function setTheme(dark: boolean, origin?: HTMLElement | null) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !document.startViewTransition) {
    commit(dark);
    return;
  }

  const rect = origin?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const radius = setRevealOrigin(x, y);

  // Dark grows out of the toggle; light pulls the dark layer back into it.
  const collapse = !dark;
  root.classList.remove(REVEAL_CLASS, COLLAPSE_CLASS);
  root.classList.add(REVEAL_CLASS);
  if (collapse) root.classList.add(COLLAPSE_CLASS);
  pulseRing(x, y, radius, collapse);

  // The toggle's thumb gets its own transition layer so it glides across
  // the track in step with the circle instead of jumping between snapshots.
  if (origin) origin.style.viewTransitionName = THUMB_NAME;

  document
    .startViewTransition(() => commit(dark))
    .finished.finally(() => {
      root.classList.remove(REVEAL_CLASS, COLLAPSE_CLASS);
      if (origin) origin.style.viewTransitionName = '';
    })
    .catch(() => {});
}

// Apply the saved theme as soon as this module loads.
root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
