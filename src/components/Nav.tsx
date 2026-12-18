"use client";

import { useEffect, useState } from "react";
import Emblem from "./Emblem";
import Logo from "./Logo";

// Ordenado por intención: compra → información → historia → soporte.
// Ciclo Phi se agrega cuando el piloto tenga reglas y puntos de devolución confirmados.
const LINKS = [
  { href: "#tienda", label: "Tienda", hint: "Formatos y precios" },
  { href: "#ingredientes", label: "Ingredientes y nutrición", hint: "7 vegetales · tabla nutricional" },
  { href: "#preparacion", label: "Preparación", hint: "1 sobre en 250 ml" },
  { href: "#historia", label: "Nuestra historia", hint: "Origen y manifiesto" },
  { href: "#ayuda", label: "Ayuda", hint: "Entregas, pagos y cambios" },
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
    // Al entrar con un ancla (#tienda) el navegador hace scroll después del montaje
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("load", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", onScroll);
    };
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
        <nav className="nav__links" aria-label="Principal">
          {LINKS.slice(1).map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <a href="#tienda" className="btn" onClick={() => setOpen(false)}>
            Tienda
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? "Cerrar menú" : "Abrir menú: tienda, ingredientes, preparación, historia y ayuda"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__burger-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="nav__burger-text">{open ? "Cerrar" : "Menú"}</span>
          </button>
        </div>
      </header>

      <nav id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-label="Menú" aria-hidden={!open} inert={!open}>
        <Emblem className="menu__emblem" mono />
        <p className="eyebrow" style={{ color: "var(--gold)", marginBottom: 18 }}>
          Φ (Phi) Hélix® · Batido nutricional 100 % vegetal
        </p>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="menu__link" onClick={() => setOpen(false)}>
            <span className="display">{l.label}</span>
            <small>{l.hint}</small>
          </a>
        ))}
      </nav>
    </>
  );
}
