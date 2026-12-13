import { navLinks } from '../data/navLinks.js';

export default function NavLinks({ activeId }) {
  return (
    <ul className="nav-links">
      {navLinks.map((link) => {
        const isActive = activeId !== null && link.href === `#${activeId}`;
        return (
          <li key={link.href}>
            <a href={link.href} className={isActive ? 'is-active' : undefined}>
              {link.label}
              {link.badge && <span className="badge-new">{link.badge}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
