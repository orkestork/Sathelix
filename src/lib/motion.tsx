"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const LOADED_EVENT = "phihelix:loaded";

/** Ejecuta `cb` de inmediato en el siguiente frame para entrada instantánea sin preloader. */
export function onLoaded(cb: () => void) {
  const id = requestAnimationFrame(cb);
  return () => cancelAnimationFrame(id);
}

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Separa un texto en palabras envueltas en <span class="word"> (para reveals). */
export function words(text: string) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="word">
      {w}&nbsp;
    </span>
  ));
}
