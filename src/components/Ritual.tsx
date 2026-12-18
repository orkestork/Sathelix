"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion } from "@/lib/motion";
import { NUTRITION } from "@/lib/data";

// Colores oficiales de la Paleta de Apoyo del Manual (pág. 10)
const STEPS = [
  {
    n: "01",
    title: "Vierte 250 ml",
    text: "Vierte agua o tu bebida vegetal favorita en tu vaso o shaker.",
    art: "/img/ing/maranon.png",
    c: "#F1EACF", // Natural Cream
  },
  {
    n: "02",
    title: "Agrega 1 sobre",
    text: "Agrega una porción exacta de 30 g de Φ (Phi) Hélix.",
    art: "/img/ing/avena.png",
    c: "#F7DCA9", // Light Apricot
  },
  {
    n: "03",
    title: "Mezcla y activa",
    text: "Agita o licúa en 30 segundos y disfruta: oficina, entreno o viaje.",
    art: "/img/ing/cacao.png",
    c: "#CE9D78", // Tierra Coral
  },
];

export default function Ritual() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(".step, .facts", {
        y: 140,
        rotate: (i) => (i % 2 ? 5 : -5),
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ritual__grid", start: "top 85%" },
      });
      gsap.from(".ritual__head h2 .ch", {
        yPercent: 100,
        opacity: 0,
        stagger: 0.04,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ritual__head", start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ritual" id="preparacion">
      <div className="ritual__head">
        <div>
          <p className="eyebrow eyebrow--ink" style={{ marginBottom: 14 }}>
            Un ritual de 30 segundos · Nutrición real para la vida en movimiento
          </p>
          <h2 className="display" style={{ overflow: "hidden" }}>
            {"Abre. Mezcla.".split("").map((c, i) => (
              <span key={i} className="ch" style={{ display: "inline-block" }}>
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
            <br />
            <span style={{ color: "var(--olive)" }}>
              Activa.
            </span>
          </h2>
        </div>
        <p>
          Una porción individual, portátil y fácil de preparar. Para la oficina, después de entrenar, de viaje o cuando
          quieras una elección más ligera.
        </p>
      </div>

      <div className="ritual__grid">
        {STEPS.map((s) => (
          <article key={s.n} className="step" style={{ background: s.c, ["--c" as string]: s.c }}>
            <img className="step__art" src={s.art} alt="" loading="lazy" />
            <span className="step__num display">{s.n}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}

        <div className="facts" id="nutricion">
          <h3>Información nutricional</h3>
          <table>
            <thead>
              <tr>
                <th />
                <th>
                  Por
                  <br />
                  100 ml
                </th>
                <th>
                  Por porción
                  <br />
                  (30 g)
                </th>
              </tr>
            </thead>
            <tbody>
              {NUTRITION.map((r) => (
                <tr key={r.label} className={r.sub ? "sub" : ""}>
                  <td>{r.label}</td>
                  <td>{r.per100}</td>
                  <td>{r.perServing}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <small>Porción: 1 sobre de 30 g preparado en 250 ml. Caja x7 (210 g), Caja x14 (420 g) y Frasco de vidrio x21 (630 g). Sigue siempre las instrucciones del empaque.</small>
        </div>
      </div>
    </section>
  );
}
