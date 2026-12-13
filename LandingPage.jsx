import { useEffect, useLayoutEffect } from 'react';

import SkipLink from './components/SkipLink.jsx';
import Header from './components/Header.jsx';
import NewsSection from './components/NewsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import useScrollPosition from './hooks/useScrollPosition.js';

// The original stylesheet (unchanged). Importing it here makes the component self-contained:
// whoever imports <LandingPage /> automatically gets the styling too.
import './styles/style.css';

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap';

/**
 * Bano Qabil landing page (News & Announcements, Services, Join banner, Footer).
 *
 * Usage:   import LandingPage from './landing-page/LandingPage.jsx';
 *          ...
 *          <LandingPage />
 */
export default function LandingPage() {
  const { scrolled, showTop } = useScrollPosition();

  // The stylesheet's scroll-in animation expects a "js" class on <html>
  // (the original index.html added it with an inline script).
  useLayoutEffect(() => {
    const root = document.documentElement;
    const hadClass = root.classList.contains('js');
    root.classList.add('js');
    return () => {
      if (!hadClass) root.classList.remove('js');
    };
  }, []);

  // Load the original Google Fonts (DM Sans + Manrope) so the page looks the same
  // even when the host project's index.html does not include them.
  useEffect(() => {
    if (document.querySelector(`link[href="${FONTS_URL}"]`)) return undefined;

    const added = [];
    const add = (attrs) => {
      const link = document.createElement('link');
      Object.entries(attrs).forEach(([k, v]) => link.setAttribute(k, v));
      document.head.appendChild(link);
      added.push(link);
    };
    add({ rel: 'preconnect', href: 'https://fonts.googleapis.com' });
    add({ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
    add({ rel: 'stylesheet', href: FONTS_URL });

    return () => added.forEach((link) => link.remove());
  }, []);

  // id="home" lives here (it was on <body> in the original) so the "Home" link and logo work.
  return (
    <div id="home">
      <SkipLink />
      <Header scrolled={scrolled} />

      <main id="main">
        <NewsSection />
        <ServicesSection />
        <CtaBanner />
      </main>

      <Footer />
      <BackToTop visible={showTop} />
    </div>
  );
}
