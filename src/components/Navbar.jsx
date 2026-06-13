import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/',       label: 'Home',    end: true },
  { to: '/shop',   label: 'Boutique' },
  { to: '/about',  label: 'À propos' },
  { to: '/gallery',label: 'Galerie' },
  { to: '/faq',    label: 'FAQ' },
  { to: '/contact',label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          <img src="/gaiabloemen-logo.png" alt="Gaia Bloemen" />
        </NavLink>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          {open ? '✕' : '☰'}
        </button>

        <ul className={`navbar__links${open ? ' open' : ''}`}>
          {LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) => isActive ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
