import { navActions } from '../data/navLinks.js';
import { ExternalIcon } from './Icons.jsx';

export default function NavActions() {
  return (
    <div className="nav-actions">
      {navActions.map((action) => (
        <a key={action.href} className={`btn btn-${action.variant}`} href={action.href}>
          {action.label}
          {action.external && <ExternalIcon />}
        </a>
      ))}
    </div>
  );
}
