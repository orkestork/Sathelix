"use client";

import { useRef, useState, type FormEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion } from "@/lib/motion";
import { CONTACT, PRESENTATIONS } from "@/lib/data";
import Emblem from "./Emblem";
import Logo from "./Logo";

export default function Footer() {
  const root = useRef<HTMLDivElement>(null);
  const [joined, setJoined] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(".pack-card, .packs__monthly", {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".packs__grid", start: "top 95%", once: true },
      });
    },
    { scope: root },
  );

  const onCommunitySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setJoined(true);
  };

  const monthlyWaHref = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(
    "Hola Phi Hélix, quiero información sobre el Programa 30 días (rutina mensual completa).",
  )}`;

  return (
    <div ref={root}>
      <section className="cta" id="pedir">
        <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
          Elige tu ritmo · Un formato para cada etapa del hábito
        </p>
        <h2 className="display" style={{ marginTop: 16 }}>
          Elige tu <span style={{ color: "var(--terracotta)" }}>programa</span>
        </h2>

        <div className="packs__grid">
          {PRESENTATIONS.map((pack) => {
            const waHref = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(pack.whatsappText)}`;
            return (
              <article key={pack.id} className={`pack-card pack-card--${pack.id}`}>
                <div className="pack-card__top">
                  <span className="eyebrow">{pack.format}</span>
                  <span className="pack-card__pill">{pack.badge}</span>
                </div>

                <div className="pack-card__visual">
                  <img src={pack.image} alt={pack.alt} loading="lazy" />
                </div>

                <div className="pack-card__body">
                  <div className="pack-card__meta">
                    <h3 className="display">{pack.title}</h3>
                    <span className="pack-card__weight">
                      <strong>{pack.netWeight}</strong> · {pack.perSachet}
                    </span>
                  </div>
                  <p>{pack.description}</p>
                  <div className="pack-card__actions">
                    <a className="btn" href={waHref} target="_blank" rel="noreferrer">
                      Pedir {pack.label}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="packs__monthly">
          <div>
            <span className="pack-card__pill">Rutina completa</span>
            <h3 className="display">Programa 30 días</h3>
            <p>La experiencia mensual completa para sostener una rutina consciente día tras día.</p>
          </div>
          <a className="btn btn--ghost" href={monthlyWaHref} target="_blank" rel="noreferrer">
            Consultar 30 días
          </a>
        </div>
      </section>

      <section className="community" id="comunidad">
        <div className="community__card">
          <div className="community__copy">
            <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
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
            <p style={{ marginTop: 18, maxWidth: 340, lineHeight: 1.5, color: "rgb(83 45 18 / .75)" }}>
              Nutrición inteligente que vibra con la energía de la tierra. Siete alimentos reales de origen vegetal en
              un ritual práctico diario.
            </p>
          </div>
          <div>
            <h4>Explora</h4>
            <ul>
              <li><a href="#filosofia">Filosofía</a></li>
              <li><a href="#orbita">Ingredientes</a></li>
              <li><a href="#promesas">Calidad</a></li>
              <li><a href="#nombre">Origen</a></li>
              <li><a href="#pedir">Programas</a></li>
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
          <span>Energía natural. Nutrición total.</span>
        </div>
      </footer>
    </div>
  );
}
