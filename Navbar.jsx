import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/navbar.css';

const THEME_CYCLE = ['light', 'dark', 'night'];

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('bq-theme');
    return THEME_CYCLE.includes(saved) ? saved : 'light';
  } catch {
    return 'light';
  }
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('bq-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  const cycleTheme = () => {
    setTheme((prev) => THEME_CYCLE[(THEME_CYCLE.indexOf(prev) + 1) % THEME_CYCLE.length]);
  };

  const themeLabel =
    theme === 'light' ? 'Dark' : theme === 'dark' ? 'Night' : 'Light';

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-logo-mark" aria-hidden="true">
            BQ
          </span>
          <span className="brand-title">Bano Qabil</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`navbar-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul className="navbar-links">
            <li>
              <NavLink to="/" end onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMenu}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/students" className="nav-students-link" onClick={closeMenu}>
                <span>Students</span>
                <span className="nav-badge-new">NEW</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses" onClick={closeMenu}>
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/faculty" onClick={closeMenu}>
                Faculty
              </NavLink>
            </li>
            <li>
              <NavLink to="/campuses" onClick={closeMenu}>
                Campuses
              </NavLink>
            </li>
            <li>
              <NavLink to="/news" onClick={closeMenu}>
                News
              </NavLink>
            </li>
            <li>
              <NavLink to="/careers" onClick={closeMenu}>
                Careers
              </NavLink>
            </li>
            <li>
              <NavLink to="/complaints" onClick={closeMenu}>
                Contact &amp; Complaints
              </NavLink>
            </li>
          </ul>

          <div className="navbar-actions">
            <a
              href="https://banoqabil.pk"
              target="_blank"
              rel="noreferrer"
              className="btn-portal"
              onClick={closeMenu}
            >
              <span>Student Portal</span>
              <span className="portal-icon" aria-hidden="true">
                ↗
              </span>
            </a>

            <button
              type="button"
              className="btn-theme-toggle"
              onClick={cycleTheme}
              aria-label={`Current theme: ${theme}. Switch to ${themeLabel} mode`}
              title={`Theme: ${theme} (click for ${themeLabel})`}
            >
              <span className="theme-dot" data-mode={theme} aria-hidden="true" />
              <span>{theme === 'light' ? 'Light' : theme === 'dark' ? 'Dark' : 'Night'}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
