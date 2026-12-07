"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Emblem from "./Emblem";
import { LOADED_EVENT } from "@/lib/motion";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const finish = () => {
        document.documentElement.style.overflow = "";
        window.dispatchEvent(new Event(LOADED_EVENT));
        (window as unknown as { __sathelixLoaded?: boolean }).__sathelixLoaded = true;
        setDone(true);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      document.documentElement.style.overflow = "hidden";
      const strokes = gsap.utils.toArray<SVGPathElement>(".loader .emblem-seven");
      const leaf = gsap.utils.toArray<SVGPathElement>(".loader .emblem-leaf");
      const counter = { v: 0 };
      const num = root.current!.querySelector(".loader__num")!;

      strokes.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(leaf, { opacity: 0, scale: 0.4, transformOrigin: "0% 100%" });
      gsap.set(".loader .emblem-ring", { opacity: 0, scale: 0.65, transformOrigin: "50% 50%" });

      gsap
        .timeline({ onComplete: finish })
        .to(strokes, { strokeDashoffset: 0, duration: 0.9, stagger: 0.16, ease: "power2.out" })
        .to(leaf, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, "-=0.3")
        .to(
          counter,
          {
            v: 7,
            duration: 1.25,
            ease: "none",
            onUpdate: () => (num.textContent = `0${Math.round(counter.v)}`),
          },
          0,
        )
        .to(".loader .emblem-ring", { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, "-=0.35")
        .to(".loader__count", { opacity: 0, y: 20, duration: 0.35 }, "+=0.1")
        .to(".loader__emblem", { scale: 0.25, opacity: 0, duration: 0.45, ease: "power3.in" }, "<")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "expo.inOut" }, "-=0.12");
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="loader" style={{ clipPath: "inset(0 0 0% 0)" }}>
      <div className="loader__emblem">
        <Emblem ring />
      </div>
      <div className="loader__count">
        <span className="eyebrow" style={{ color: "var(--earth-deep)" }}>
          Phi Hélix® · Alimentación Milenaria
          <br />
          7 ingredientes vegetales
        </span>
        <span className="loader__num display outline">00</span>
      </div>
    </div>
  );
}
