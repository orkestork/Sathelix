"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion } from "@/lib/motion";
import { NAME_PARTS } from "@/lib/data";

export default function NameStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q(".name__track")[0] as HTMLElement;
      const items = q(".name__item") as HTMLElement[];
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const bend = () => {
          const vw = window.innerWidth;
          const tx = Number(gsap.getProperty(track, "x"));
          items.forEach((el) => {
            const center = el.offsetLeft + el.offsetWidth / 2 + tx;
            const d = gsap.utils.clamp(-1.2, 1.2, (center - vw / 2) / vw);
            gsap.set(el, { rotate: d * 20, y: d * d * 220 });
          });
        };

        if (reducedMotion()) {
          bend();
          return;
        }

        const distance = () => Math.max(track.scrollWidth - window.innerWidth * 0.5, 1);

        gsap
          .timeline({
            onUpdate: bend,
            scrollTrigger: {
              trigger: q(".name__pin")[0],
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onRefresh: bend,
            },
          })
          .to(track, { x: () => -distance(), ease: "none" }, 0)
          .to(q(".name__lead"), { opacity: 0, y: -36, ease: "none", duration: 0.14 }, 0.02)
          .to(q(".name__title"), { opacity: 0, yPercent: -24, ease: "none", duration: 0.2 }, 0.04);

        gsap.from(q(".name__title textPath"), {
          attr: { startOffset: "85%" },
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });

      mm.add("(max-width: 768px)", () => {
        gsap.set(track, { clearProps: "transform" });
        gsap.set(items, { clearProps: "transform" });
        gsap.set(q(".name__lead, .name__title"), { clearProps: "transform,opacity" });
        if (reducedMotion()) return;

        gsap.from(items, {
          y: 28,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: { trigger: track, start: "top 88%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="name" id="nombre">
      <div className="name__pin">
        <svg className="name__title" viewBox="0 0 1400 360" aria-label="Phi Hélix, equilibrio vital">
          <defs>
            <path id="name-arc" d="M 60 340 Q 700 10 1340 340" />
          </defs>
          <text textAnchor="middle">
            <textPath href="#name-arc" startOffset="50%">
              Phi Hélix, equilibrio vital
            </textPath>
          </text>
        </svg>

        <div className="name__mobile-head">
          <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
            El origen del nombre
          </p>
          <h2 className="display">
            Phi Hélix, <span style={{ color: "var(--olive)" }}>equilibrio vital</span>
          </h2>
        </div>

        <p className="name__lead">
          Nutrirse es volver al ritmo natural de la energía. La ciencia del equilibrio vital, desde nuestro origen.
        </p>

        <div className="name__arc" aria-hidden="true" />

        <div className="name__track">
          {NAME_PARTS.map((p) => (
            <article key={p.tag} className="name__item">
              <span className="name__word display outline">{p.word}</span>
              <span className="tag">{p.tag}</span>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
