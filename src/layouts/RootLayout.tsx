import { useEffect, useLayoutEffect } from 'react';
import { Outlet, ScrollRestoration, useMatches } from 'react-router-dom';

/**
 * One IntersectionObserver for every `[data-reveal]` element on the site,
 * including ones mounted later (lazy routes, "show more" lists).
 */
function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // An attribute, not a class: React rewrites `className` when a
            // component re-renders, which would hide the element again.
            entry.target.setAttribute('data-revealed', '');
            io.unobserve(entry.target);
          }
        }
      },
      // threshold 0: very tall blocks (long post grids) must still reveal.
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    const observe = (root: ParentNode) =>
      root
        .querySelectorAll('[data-reveal]:not([data-revealed])')
        .forEach((el) => io.observe(el));

    observe(document);
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        // React may reuse an element (e.g. a loading <ul> becoming the real
        // list) and only add `data-reveal` to it: watch that attribute too.
        if (
          record.type === 'attributes' &&
          record.target instanceof Element &&
          record.target.matches('[data-reveal]:not([data-revealed])')
        ) {
          io.observe(record.target);
          continue;
        }
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches('[data-reveal]:not([data-revealed])'))
              io.observe(node);
            observe(node);
          }
        });
      }
    });
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-reveal'],
    });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
}

/**
 * Puts the site's title back whenever another page opens. Posts, authors, tags
 * and the "More" pages set a title of their own, which would otherwise stay in
 * the browser tab after leaving them.
 */
function useTitleReset(routeId?: string) {
  // A layout effect runs before the effects in which those pages set theirs.
  useLayoutEffect(() => {
    document.title = 'Sugar Labs';
  }, [routeId]);
}

const RootLayout = () => {
  useScrollReveal();
  // Keyed on the matched route (not the URL) so changing a filter or page
  // number within the same page doesn't replay the fade.
  const matches = useMatches();
  const routeId = matches[matches.length - 1]?.id;
  useTitleReset(routeId);

  return (
    <>
      <ScrollRestoration />
      <div key={routeId} className="page-in">
        <Outlet />
      </div>
    </>
  );
};

export default RootLayout;
