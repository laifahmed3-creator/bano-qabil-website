
import { useState } from "react";
import banoLogo from "./assets/download.jpg";

function Navbar({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={banoLogo} alt="Bano Qabil logo" />
        <h2>Bano Qabil</h2>
      </div>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`navbar-menu${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        <ul className="nav-links">
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li className="students-link">
            <a href="#students" onClick={() => setMenuOpen(false)}>Students</a>
            <span>NEW</span>
          </li>
          <li><a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a></li>
          <li><a href="#faculty" onClick={() => setMenuOpen(false)}>Faculty</a></li>
          <li><a href="#campuses" onClick={() => setMenuOpen(false)}>Campuses</a></li>
          <li><a href="#careers" onClick={() => setMenuOpen(false)}>Careers</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact & Complaints</a></li>
        </ul>

        <div className="nav-buttons">
          <a href="#portal" className="portal-btn" onClick={() => setMenuOpen(false)}>
            Student Portal ↗
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
            aria-pressed={darkMode}
            onClick={onToggleTheme}
          >
            <span aria-hidden="true">{darkMode ? "☀" : "☾"}</span>
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;