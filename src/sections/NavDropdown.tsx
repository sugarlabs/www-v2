import { useEffect, useId, useRef } from 'react';
import type { PointerEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { ChevronDown } from 'lucide-react';
import { isPathActive } from '@/constants/Header';

type NavDropdownProps = {
  id: string;
  label: string;
  items: { label: string; path: string }[];
  isActive: boolean;
  setActive: (id: string | null) => void;
  onNavigate: () => void;
};

/**
 * Desktop nav dropdown. Opens on click, on mouse hover, and with ArrowDown;
 * closes on Escape, outside click, or when focus leaves it.
 */
const NavDropdown = ({
  id,
  label,
  items,
  isActive,
  setActive,
  onNavigate,
}: NavDropdownProps) => {
  const { pathname } = useLocation();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hasActiveItem = items.some((item) => isPathActive(pathname, item.path));

  useEffect(() => {
    if (!isActive) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isActive, setActive]);

  // Hover only for real mice, so a tap doesn't open and then immediately toggle closed.
  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(id);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') setActive(null);
  };

  const focusItem = (index: number) => {
    const links =
      rootRef.current?.querySelectorAll<HTMLAnchorElement>('[role="menu"] a');
    links?.[index]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActive(null);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isActive) {
          e.stopPropagation();
          setActive(null);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setActive(isActive ? null : id)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive(id);
            requestAnimationFrame(() => focusItem(0));
          }
        }}
        aria-expanded={isActive}
        aria-controls={menuId}
        aria-haspopup="true"
        className={`inline-flex min-h-11 items-center gap-1 rounded px-3 text-sm font-medium transition-colors duration-150 hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800 dark:hover:text-brand-300 ${
          isActive || hasActiveItem
            ? 'text-brand-600 dark:text-brand-300'
            : 'text-gray-700 dark:text-gray-200'
        }`}
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-150 ${isActive ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isActive && (
          // pt-2 instead of a margin keeps the hover area continuous.
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 z-50 pt-2"
          >
            <ul
              id={menuId}
              role="menu"
              className="w-56 overflow-hidden rounded-xl bg-white py-2 shadow-xl ring-1 ring-black dark:bg-gray-800 dark:ring-white/15"
            >
              {items.map((item, index) => {
                const active = isPathActive(pathname, item.path);
                return (
                  <li key={item.path} role="none">
                    <Link
                      role="menuitem"
                      to={item.path}
                      onClick={onNavigate}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                          e.preventDefault();
                          const delta = e.key === 'ArrowDown' ? 1 : -1;
                          focusItem(
                            (index + delta + items.length) % items.length,
                          );
                        }
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`group flex min-h-11 items-center px-4 text-sm transition-colors duration-200 hover:bg-gray-50 hover:text-blue-600 dark:hover:bg-gray-700 dark:hover:text-blue-400 ${
                        active
                          ? 'bg-gray-50 text-blue-600 dark:bg-gray-700 dark:text-blue-400'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mr-2 h-2 w-2 rounded-full bg-blue-600 transition-all duration-200 dark:bg-blue-400 ${
                          active
                            ? 'scale-100 opacity-100'
                            : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100'
                        }`}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavDropdown;
