"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, onLoaded, reducedMotion } from "@/lib/motion";
import { PRESENTATIONS } from "@/lib/data";
import ThreeBoxHero, { type ViewPreset } from "./ThreeBoxHero";
import type { BoxVariant } from "@/lib/boxTextures";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [variant, setVariant] = useState<BoxVariant>("x7");
  const [preset, setPreset] = useState<ViewPreset>("hero");
  const [autoSpin, setAutoSpin] = useState(false);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.set(q(".hero__core-glow"), { scale: 0.35, opacity: 0 });
      gsap.set(q(".hero__bottom"), { opacity: 0, y: 18 });

      const off = onLoaded(() => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(q(".hero__core-glow"), { scale: 1, opacity: 1, duration: 1.8 }, 0)
          .to(q(".hero__bottom"), { opacity: 1, y: 0, duration: 0.9 }, 0.95);
      });

      return () => off();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" id="top" aria-label="Phi Hélix 3D">
      {/* Resplandor oscuro verdoso central */}
      <div className="hero__core-glow" aria-hidden="true" />

      {/* Caja 3D limpia y sencilla, centrada e interactiva 360° */}
      <ThreeBoxHero
        variant={variant}
        preset={preset}
        autoSpin={autoSpin}
        onUserInteract={() => setAutoSpin(false)}
      />

      {/* Controles discretos abajo */}
      <div className="hero__bottom">
        <div className="hero__dock">
          <div className="hero__switcher" role="tablist" aria-label="Formato de caja">
            {PRESENTATIONS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={variant === pack.id}
                className={`hero__tab ${variant === pack.id ? "is-active" : ""}`}
                onClick={() => {
                  setVariant(pack.id);
                  setPreset("hero");
                  setAutoSpin(false);
                }}
              >
                {pack.id === "x7" ? "x 7" : "x 14"}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`hero__angle ${autoSpin ? "is-active" : ""}`}
            onClick={() => setAutoSpin((s) => !s)}
            aria-pressed={autoSpin}
          >
            {autoSpin ? "Pausar" : "↻ 360°"}
          </button>

          <a href="#filosofia" className="hero__angle" aria-label="Bajar a explorar">
            ↓
          </a>
        </div>
      </div>
    </section>
  );
}
