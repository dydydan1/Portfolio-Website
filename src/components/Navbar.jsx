import { useEffect, useState } from "react";
import { navItems } from "../data.js";
import Logo from "./Logo.jsx";
import { ArrowUpRight, Close, Menu } from "./Icons.jsx";

export default function Navbar({ active, home = "" }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="nav__bar">
        <Logo home={home} />

        <nav className="nav__links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`${home}#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--dark btn--sm nav__cta" href={`${home}#contact`}>
          Let's Talk
          <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <Close /> : <Menu />}
        </button>
      </div>

      <div className="nav__panel" id="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`${home}#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--dark" href={`${home}#contact`} onClick={closeMenu}>
          Let's Talk
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
