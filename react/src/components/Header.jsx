// Header.jsx
import { useState } from 'react';

export default function Header({ cartCount }) {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <nav className={`nav container ${open ? 'open' : ''}`}>
        <a href="#top" className="logo">
          <span className="logo-dot"></span> Crème & Co.
        </a>
        <ul className="nav-links">
          <li><a href="#menu" onClick={closeMenu}>Menu</a></li>
          <li><a href="#story" onClick={closeMenu}>Our story</a></li>
          <li><a href="#order" onClick={closeMenu}>Order</a></li>
        </ul>
        <button className="nav-cta cart-badge">
          Order ahead
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>
    </header>
  );
}
