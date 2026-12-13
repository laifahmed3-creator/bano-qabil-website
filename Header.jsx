import { useEffect, useRef, useState } from 'react';
import Brand from './Brand.jsx';
import NavLinks from './NavLinks.jsx';
import NavActions from './NavActions.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';
import useScrollSpy from '../hooks/useScrollSpy.js';

export default function Header({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const isDesktop = useMediaQuery('(min-width: 1100px)');
  const activeId = useScrollSpy(['news', 'services']);

  const closeMenu = () => setMenuOpen(false);

  // Close the menu when the layout switches (e.g. rotating a tablet to desktop width)
  useEffect(() => {
    setMenuOpen(false);
  }, [isDesktop]);

  // Lock page scrolling while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Escape closes the menu, tapping outside the header closes it
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClickOutside);
    };
  }, [menuOpen]);

  // Choosing any link inside the menu closes it
  const handleNavClick = (e) => {
    if (e.target.closest('a')) closeMenu();
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' is-scrolled' : ''}`}
      id="site-header"
    >
      <div className="header-inner">
        <Brand />

        <button
          ref={toggleRef}
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <nav
          className={`nav${menuOpen ? ' is-open' : ''}`}
          id="primary-nav"
          aria-label="Main navigation"
          onClick={handleNavClick}
        >
          <NavLinks activeId={activeId} />
          <NavActions />
        </nav>
      </div>
    </header>
  );
}
