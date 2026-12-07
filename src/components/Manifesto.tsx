"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion, words } from "@/lib/motion";
import Emblem from "./Emblem";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.to(".manifesto__text .word", {
        opacity: 1,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: { trigger: ".manifesto__text", start: "top 88%", end: "center 56%", scrub: true },
      });
      gsap.to(".manifesto__bg", {
        rotate: 90,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="manifesto" id="manifiesto">
      <Emblem className="manifesto__bg" mono ring />
      <div className="manifesto__inner">
        <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
          07 / Manifiesto
        </p>
        <h2 className="display">
          Más que <span style={{ color: "var(--terracotta)" }}>un batido</span>
        </h2>
        <p className="manifesto__text">
          {words(
            "Una forma más consciente de volver a lo esencial. La vida no es simplemente una suma de calorías: es un sistema de proporciones, ritmos y relaciones que trabajan juntos. Phi Hélix reúne siete alimentos de origen vegetal para crear una experiencia simple, honesta y diseñada para la vida real.",
          )}
        </p>
        <p className="manifesto__sign display" style={{ fontSize: "clamp(24px, 2.5vw, 36px)" }}>
          Abre el ciclo. Activa tu equilibrio.
        </p>
      </div>
    </section>
  );
}
