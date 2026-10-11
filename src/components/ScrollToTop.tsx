import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Universal ScrollToTop component:
 * Ensures that whenever a route, parameter, or tool/specialty changes,
 * the viewport is automatically and immediately reset to the top of the page,
 * preventing the user from landing at the bottom where footer/disclaimers are located.
 */
export const ScrollToTop: React.FC = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // A catalog anchor is navigation, not a request to scroll to the top.
    // This keeps the header's Calculadoras link functional on desktop and mobile.
    if (hash) {
      const targetId = decodeURIComponent(hash.substring(1));
      const rafAnchor = requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => cancelAnimationFrame(rafAnchor);
    }
    // 1. Reset standard window scroll
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });

    // 2. Reset document root scroll positions
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }

    // 3. Reset main viewport element if scrollable
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.scrollTop = 0;
    }

    // 4. Also double-check on next animation frame in case layout shifted
    const rafId = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, search, hash]);

  return null;
};

/**
 * Helper to smoothly or instantly scroll to the top of tools or viewport
 */
export const scrollToToolsTop = (elementId?: string) => {
  if (elementId) {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (document.documentElement) document.documentElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
};
