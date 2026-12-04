import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import logo from '/assets/Icons/logo.svg';
import NavDropdown from '@/sections/NavDropdown';
import { isPathActive, navigationData } from '@/constants/Header';
import DarkModeToggle from '@/components/shared/DarkModeToggle';

const ctaClasses =
  'inline-flex items-center justify-center font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors duration-150 dark:bg-brand-400 dark:text-gray-950 dark:hover:bg-brand-300';

const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Desktop dropdowns and the mobile accordion keep separate state: the
  // hidden desktop dropdown's outside-click listener would otherwise close a
  // mobile section on pointerdown, and the tap's click would reopen it.
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  // Close everything when navigating
  const handleNavigation = useCallback(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileSection(null);
  }, []);

  // Also close on route changes that don't go through a menu link (back/forward)
  useEffect(handleNavigation, [pathname, handleNavigation]);

  // Close mobile menu when the viewport grows to desktop
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) handleNavigation();
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [handleNavigation]);

  // Lock page scroll behind the mobile menu. iOS Safari needs overflow
  // hidden on both <html> and <body>.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const { documentElement: html, body } = document;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close dropdown and menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleNavigation();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNavigation]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex-shrink-0 flex items-center"
              onClick={handleNavigation}
            >
              <img
                src={logo}
                alt="Sugar Labs"
                width={144}
                height={48}
                className="h-8 md:h-12 w-auto"
              />
            </Link>

            {/* Mobile menu toggle button (visible below lg) */}
            <button
              type="button"
              className="lg:hidden relative w-11 h-11 -mr-2 rounded z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span
                  className={`block w-6 h-0.5 bg-gray-600 dark:bg-gray-200 transition-transform duration-200 ${
                    isMobileMenuOpen
                      ? 'rotate-45 translate-y-1.5'
                      : 'translate-y-[-4px]'
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-gray-600 dark:bg-gray-200 transition-opacity duration-200 mt-1 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block w-6 h-0.5 bg-gray-600 dark:bg-gray-200 transition-transform duration-200 mt-1 ${
                    isMobileMenuOpen
                      ? '-rotate-45 -translate-y-1.5'
                      : 'translate-y-[4px]'
                  }`}
                />
              </div>
            </button>

            {/* Desktop Navigation (visible from lg and up) */}
            <nav
              aria-label="Main"
              className="hidden lg:flex lg:items-center lg:space-x-4"
            >
              {/* Dropdown menus */}
              {Object.entries(navigationData.dropdowns).map(
                ([key, dropdown]) => (
                  <NavDropdown
                    key={key}
                    id={key}
                    label={dropdown.label}
                    items={dropdown.items}
                    isActive={activeDropdown === key}
                    setActive={setActiveDropdown}
                    onNavigate={handleNavigation}
                  />
                ),
              )}

              {/* Regular links */}
              {navigationData.links.map((link) => {
                const isActive = isPathActive(pathname, link.path);
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-2 py-2 font-medium rounded text-sm whitespace-nowrap
                              transition-colors duration-150 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-brand-600 dark:hover:text-brand-300
                              ${isActive ? 'text-brand-600 dark:text-brand-300' : 'text-gray-700 dark:text-gray-200'}`}
                    onClick={handleNavigation}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="flex items-center gap-3">
                <DarkModeToggle />

                {/* CTA Button */}
                <Link
                  to="/try-sugar"
                  className={`${ctaClasses} px-3 lg:px-4 py-2 rounded text-sm`}
                  onClick={handleNavigation}
                >
                  TRY NOW
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/30 lg:hidden z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        pathname={pathname}
        activeDropdown={mobileSection}
        setActiveDropdown={setMobileSection}
        onClose={handleNavigation}
      />

      {/* Space holder to prevent content from being hidden under fixed header */}
      <div className="h-16 md:h-20" />
    </>
  );
};

// Mobile Navigation Drawer component to keep the main component cleaner
const MobileNavDrawer: React.FC<{
  isOpen: boolean;
  pathname: string;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
  onClose: () => void;
}> = ({ isOpen, pathname, activeDropdown, setActiveDropdown, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          id="mobile-menu"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.2 }}
          className="fixed lg:hidden top-16 md:top-20 right-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-gray-900 shadow-lg z-40 flex flex-col"
        >
          {/* Scrollable content area */}
          <nav
            aria-label="Main"
            className="flex-1 overflow-y-auto overscroll-contain py-3"
          >
            <div className="space-y-1">
              {/* Dropdown menus */}
              {Object.entries(navigationData.dropdowns).map(
                ([key, dropdown]) => {
                  const isOpenSection = activeDropdown === key;
                  const panelId = `mobile-menu-${key}`;
                  return (
                    <div key={key} className="px-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(isOpenSection ? null : key)
                        }
                        className={`flex items-center justify-between w-full min-h-11 text-left px-2
                              font-medium rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150
                              ${
                                dropdown.items.some((item) =>
                                  isPathActive(pathname, item.path),
                                )
                                  ? 'text-brand-600 dark:text-brand-300'
                                  : 'text-gray-700 dark:text-gray-200'
                              }`}
                        aria-expanded={isOpenSection}
                        aria-controls={panelId}
                      >
                        <span>{dropdown.label}</span>
                        <svg
                          className={`w-5 h-5 transition-transform duration-200 ${
                            isOpenSection ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpenSection && (
                          <m.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 space-y-1 pb-2">
                              {dropdown.items.map((item) => {
                                const isItemActive = isPathActive(
                                  pathname,
                                  item.path,
                                );
                                return (
                                  <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={onClose}
                                    aria-current={
                                      isItemActive ? 'page' : undefined
                                    }
                                    className={`flex items-center min-h-11 px-4 rounded transition-colors duration-150
                                        hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-brand-600 dark:hover:text-brand-300
                                        ${isItemActive ? 'text-brand-600 dark:text-brand-300 bg-gray-50 dark:bg-gray-800' : 'text-gray-600 dark:text-gray-300'}`}
                                  >
                                    {item.label}
                                  </Link>
                                );
                              })}
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                },
              )}

              {/* Regular links */}
              {navigationData.links.map((link) => {
                const isActive = isPathActive(pathname, link.path);
                return (
                  <div key={link.label} className="px-2">
                    <Link
                      to={link.path}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center min-h-11 px-2 font-medium rounded transition-colors duration-150
                              hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-brand-600 dark:hover:text-brand-300
                              ${isActive ? 'text-brand-600 dark:text-brand-300 bg-gray-50 dark:bg-gray-800' : 'text-gray-700 dark:text-gray-200'}`}
                    >
                      {link.label}
                    </Link>
                  </div>
                );
              })}
            </div>
            <div className="px-4 py-3">
              <DarkModeToggle />
            </div>
          </nav>

          {/* CTA button footer */}
          <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
            <Link
              to="/try-sugar"
              onClick={onClose}
              className={`${ctaClasses} px-6 py-3 rounded w-full`}
            >
              TRY NOW
            </Link>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export default Header;
