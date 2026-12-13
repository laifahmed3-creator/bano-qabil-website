import { useEffect, useState } from 'react';

/**
 * Tracks the page scroll position (throttled with requestAnimationFrame).
 * Returns { scrolled, showTop } used by the header shadow and the back-to-top button.
 */
export default function useScrollPosition({ headerOffset = 8, topOffset = 600 } = {}) {
  const [state, setState] = useState({ scrolled: false, showTop: false });

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop;
      const next = { scrolled: y > headerOffset, showTop: y >= topOffset };
      setState((prev) =>
        prev.scrolled === next.scrolled && prev.showTop === next.showTop ? prev : next
      );
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [headerOffset, topOffset]);

  return state;
}
