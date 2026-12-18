"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, onLoaded, reducedMotion } from "@/lib/motion";
import ThreeBoxHero, { type ViewPreset } from "./ThreeBoxHero";
import type { BoxVariant } from "@/lib/boxTextures";

const VARIANTS: { id: BoxVariant; label: string; image: string; alt: string }[] = [
  {
    id: "x7",
    label: "Caja x7",
    image: "/img/box-x7.png",
    alt: "Caja Phi Hélix con 7 sobres de 30 g de batido nutricional 100 % vegetal",
  },
  {
    id: "x14",
    label: "Caja x14",
    image: "/img/box-x14.png",
    alt: "Caja Phi Hélix con 14 sobres de 30 g de batido nutricional 100 % vegetal",
  },
];

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [variant, setVariant] = useState<BoxVariant>("x7");
  const [preset, setPreset] = useState<ViewPreset>("hero");
  const [autoSpin, setAutoSpin] = useState(false);
  // "static": solo imagen (movimiento reducido o sin WebGL) · "loading": imagen visible mientras carga el 3D · "ready"
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const prefersReduced = useSyncExternalStore(subscribeReducedMotion, reducedMotion, () => false);
  const mode = prefersReduced || status === "failed" ? "static" : status;

  const onReady = useCallback(() => setStatus((s) => (s === "failed" ? s : "ready")), []);
  const onError = useCallback(() => setStatus("failed"), []);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q(".hero__copy > *"), { opacity: 0, y: 22 });
      const off = onLoaded(() => {
        gsap.to(q(".hero__copy > *"), { opacity: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "expo.out" });
      });
      return () => off();
    },
    { scope: root },
  );

  const current = VARIANTS.find((v) => v.id === variant)!;
  const show3D = mode !== "static";

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow">Phi Hélix® · Hecho en Colombia</p>
        <h1 id="hero-title" className="hero__title display">
          Nutrición vegetal <span>para tu día</span>
        </h1>
        <p className="hero__lead">Batido nutricional 100 % vegetal en polvo, en sobres individuales.</p>
        <ul className="hero__facts" aria-label="En resumen">
          <li>7 ingredientes vegetales</li>
          <li>Sobres de 30 g</li>
          <li>0 g azúcares añadidos</li>
        </ul>
        <div className="hero__ctas">
          <a href="#caja-x7" className="btn btn--light">
            Comprar caja x7
          </a>
          <a href="#ingredientes" className="hero__link">
            Ver ingredientes <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className={`hero__stage is-${mode}`}>
        <div className="hero__core-glow" aria-hidden="true" />

        {/* Imagen estática: visible desde el primer momento y como respaldo si el 3D no carga */}
        <img
          className="hero__fallback"
          src={current.image}
          alt={current.alt}
          fetchPriority="high"
          aria-hidden={mode === "ready"}
        />

        {show3D && (
          <ThreeBoxHero
            variant={variant}
            preset={preset}
            autoSpin={autoSpin}
            onUserInteract={() => setAutoSpin(false)}
            onReady={onReady}
            onError={onError}
          />
        )}

        <div className="hero__dock">
          <div className="hero__switcher" role="group" aria-label="Ver formato de caja">
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={variant === v.id}
                className={`hero__tab ${variant === v.id ? "is-active" : ""}`}
                onClick={() => {
                  setVariant(v.id);
                  setPreset("hero");
                  setAutoSpin(false);
                }}
              >
                {v.label}
              </button>
            ))}
          </div>

          {mode === "ready" && (
            <button
              type="button"
              className={`hero__angle ${autoSpin ? "is-active" : ""}`}
              onClick={() => setAutoSpin((s) => !s)}
              aria-pressed={autoSpin}
              aria-label={autoSpin ? "Pausar giro de la caja" : "Girar la caja 360 grados"}
            >
              {autoSpin ? "Pausar" : "↻ 360°"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
