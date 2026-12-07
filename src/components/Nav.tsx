"use client";

import { useEffect, useState } from "react";
import Emblem from "./Emblem";
import Logo from "./Logo";

const LINKS = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#promesas", label: "Calidad" },
  { href: "#orbita", label: "Ingredientes" },
  { href: "#nombre", label: "Origen" },
  { href: "#ritual", label: "Ritual" },
  { href: "#pedir", label: "Programas" },
  { href: "#comunidad", label: "Comunidad" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      setOverDark(window.scrollY < window.innerHeight * 0.82);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const darkMode = overDark || open;

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""} ${overDark ? "is-dark" : ""}`}>
        <a href="#top" className="nav__brand" aria-label="Phi Hélix®, inicio" onClick={() => setOpen(false)}>
          <Emblem className="nav__emblem" />
          <Logo className="nav__logo" inverted={darkMode} />
        </a>
        <div className="nav__actions">
          <a href="#pedir" className="btn" onClick={() => setOpen(false)}>
            Tienda
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <Emblem className="menu__emblem" mono />
        <p className="eyebrow" style={{ color: "var(--gold)", marginBottom: 18 }}>
          Φ (Phi) Hélix® · Alimentación Milenaria · Hecho en Colombia
        </p>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="menu__link display" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </>
  );
}
