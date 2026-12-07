"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion, words } from "@/lib/motion";
import Emblem from "./Emblem";

export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.to(".statement .word, .statement .ico", {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "center 52%", scrub: true },
      });
      gsap.from(".statement .ico", {
        rotate: -180,
        scale: 0.3,
        stagger: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 60%", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="statement" id="filosofia">
      <div className="statement__wrap">
        <p className="eyebrow statement__kicker">La receta ya estaba en la naturaleza</p>
        <p className="statement__copy">
          {words("¿Y si la naturaleza escribió la receta perfecta mucho antes que nosotros?")}
          <span className="ico word">
            <img src="/img/ing/quinoa.png" alt="" />
          </span>{" "}
          {words("El universo no prospera con ingredientes aislados, sino con un orden invisible")}
          <span className="ico word" style={{ color: "var(--gold)" }}>
            <Emblem />
          </span>{" "}
          <span className="word">
            <em>donde</em>&nbsp;
          </span>
          <span className="word">
            <em>cada</em>&nbsp;
          </span>
          <span className="word">
            <em>elemento</em>&nbsp;
          </span>
          <span className="word">
            <em>equilibra</em>&nbsp;
          </span>
          {words("a los demás. Siete alimentos reales en una mezcla creada para la vida en movimiento.")}
          <span className="ico word">
            <img src="/img/ing/canela.png" alt="" />
          </span>
        </p>
      </div>
    </section>
  );
}
