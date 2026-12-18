"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/data";
import Emblem from "./Emblem";
import Logo from "./Logo";

export default function Footer() {
  const [joined, setJoined] = useState(false);

  const onCommunitySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setJoined(true);
  };

  return (
    <div>
      <section className="community" id="comunidad">
        <div className="community__card">
          <div className="community__copy">
            <p className="eyebrow eyebrow--ink">
              La Comunidad Φ
            </p>
            <h2 className="display">
              Compartir bienestar <span style={{ color: "var(--olive)" }}>crea valor</span>
            </h2>
            <p>
              Únete a una comunidad que recomienda mejores hábitos desde la experiencia real. Regístrate para recibir
              novedades, beneficios y acceso anticipado al programa de embajadores.
            </p>
          </div>

          {joined ? (
            <div className="community__done">
              <Emblem className="community__done-icon" ring />
              <h3 className="display">¡Bienvenido a la Comunidad Φ!</h3>
              <p>Gracias por registrarte. Te mantendremos al tanto de lanzamientos y beneficios exclusivos.</p>
            </div>
          ) : (
            <form className="community__form" onSubmit={onCommunitySubmit}>
              <input type="text" name="name" placeholder="Nombre completo" aria-label="Nombre completo" required />
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                aria-label="Correo electrónico"
                required
              />
              <input type="text" name="city" placeholder="Ciudad" aria-label="Ciudad" required />
              <label className="community__consent">
                <input type="checkbox" name="consent" required />
                <span>
                  Autorizo a Phi Hélix a tratar mis datos para enviarme novedades, según la{" "}
                  <a href="#privacidad">política de privacidad</a>.
                </span>
              </label>
              <button type="submit" className="btn">
                Unirme a la comunidad
              </button>
              <small>Registro informativo. Sin costos ni compromisos.</small>
            </form>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer__cols">
          <div>
            <div className="footer__brand">
              <Emblem ring className="footer__emblem" />
              <Logo tagline className="footer__logo" />
            </div>
            <p className="footer__about">
              Batido nutricional 100 % vegetal en polvo, en sobres individuales. Siete ingredientes vegetales, hecho
              en Colombia.
            </p>
            <p className="footer__digital">
              El ecosistema digital de Phi Hélix® está a cargo de <strong>Phi Hélix Digital</strong>.
            </p>
          </div>
          <div>
            <h4>Comprar</h4>
            <ul>
              <li><a href="#tienda">Tienda y precios</a></li>
              <li><a href="#entregas">Entregas</a></li>
              <li><a href="#pagos">Pagos</a></li>
              <li><a href="#devoluciones">Cambios y devoluciones</a></li>
            </ul>
          </div>
          <div>
            <h4>Ayuda</h4>
            <ul>
              <li><a href="#ayuda">Preguntas frecuentes</a></li>
              <li><a href="#ingredientes">Ingredientes y nutrición</a></li>
              <li><a href="#privacidad">Privacidad</a></li>
              <li><a href="#terminos">Términos</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noreferrer">
                  WhatsApp · {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.websiteUrl} target="_blank" rel="noreferrer">
                  {CONTACT.website}
                </a>
              </li>
              <li>{CONTACT.city}</li>
            </ul>
          </div>
          <div>
            <h4>Síguenos</h4>
            <ul>
              <li><a href="https://instagram.com/PhiHelix" target="_blank" rel="noreferrer">Instagram · {CONTACT.handle}</a></li>
              <li><a href="https://tiktok.com/@PhiHelix" target="_blank" rel="noreferrer">TikTok · {CONTACT.handle}</a></li>
              <li><a href="https://facebook.com/PhiHelix" target="_blank" rel="noreferrer">Facebook · {CONTACT.handle}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__legal">
          <span>© 2026 Φ (Phi) Hélix® · Alimentación Milenaria · {CONTACT.city}</span>
          <span>
            <a href="#privacidad">Privacidad</a> · <a href="#terminos">Términos</a> · Sitio por Phi Hélix Digital
          </span>
        </div>
      </footer>
    </div>
  );
}
