"use client";

import { useState } from "react";
import { INGREDIENTS } from "@/lib/data";

export default function Orbit() {
  const [active, setActive] = useState(0);
  const current = INGREDIENTS[active];

  const prev = () => setActive((i) => (i - 1 + INGREDIENTS.length) % INGREDIENTS.length);
  const next = () => setActive((i) => (i + 1) % INGREDIENTS.length);

  return (
    <section className="ing" id="orbita" aria-label="Los siete ingredientes vegetales">
      <div className="ing__inner">
        <div className="ing__head">
          <div>
            <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
              Siete alimentos · Una mezcla
            </p>
            <h2 className="display">
              Nutrición arraigada <span style={{ color: "var(--terracotta)" }}>en nuestra tierra</span>
            </h2>
          </div>
          <p className="ing__intro">
            Cada ingrediente cumple un propósito real en la fórmula. Explora los siete alimentos 100% vegetales que
            componen cada sobre de 30 g.
          </p>
        </div>

        <div className="ing__layout">
          {/* Lista numerada interactiva 01–07 */}
          <div className="ing__list" role="tablist" aria-label="Selecciona un ingrediente">
            {INGREDIENTS.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ing__row ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActive(idx)}
                  onMouseEnter={() => setActive(idx)}
                >
                  <span className="ing__idx">0{idx + 1}</span>
                  <span className="ing__row-name">{item.name}</span>
                  <span className="ing__row-note">{item.note}</span>
                  <span className="ing__row-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Escenario editorial del ingrediente seleccionado */}
          <article className="ing__stage" aria-live="polite">
            <div className="ing__stage-top">
              <span className="ing__counter">
                <strong>0{active + 1}</strong> / 07 · Alimento real
              </span>
              <div className="ing__nav">
                <button type="button" onClick={prev} aria-label="Ingrediente anterior">
                  ←
                </button>
                <button type="button" onClick={next} aria-label="Siguiente ingrediente">
                  →
                </button>
              </div>
            </div>

            <div className="ing__visual">
              <img key={current.slug} src={`/img/ing/${current.slug}.png`} alt={current.name} />
            </div>

            <div className="ing__details" key={`${current.slug}-copy`}>
              <span className="ing__pill">{current.note}</span>
              <h3 className="display">{current.name}</h3>
              <p>{current.benefit}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
