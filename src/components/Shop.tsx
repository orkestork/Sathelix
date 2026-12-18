"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, reducedMotion } from "@/lib/motion";
import { PRODUCTS, PURCHASE, formatCOP, orderMessage, whatsappHref, type Product } from "@/lib/data";

/** Ilustración del frasco mientras llega la foto aprobada del empaque de vidrio. */
function Jar({ small = false }: { small?: boolean }) {
  return (
    <svg className={`jar ${small ? "jar--sm" : ""}`} viewBox="0 0 160 220" aria-hidden="true">
      <rect x="34" y="8" width="92" height="30" rx="6" fill="#d7b36b" />
      <rect x="34" y="30" width="92" height="8" fill="#c99f52" />
      <path d="M40 40h80c10 0 18 8 18 18v136c0 10-8 18-18 18H40c-10 0-18-8-18-18V58c0-10 8-18 18-18Z" fill="#2a1a0d" opacity=".92" />
      <path d="M30 70h8v120h-8z" fill="#fff" opacity=".12" />
      <rect x="32" y="86" width="96" height="88" rx="6" fill="#1b1b16" />
      <rect x="32" y="86" width="96" height="20" rx="6" fill="#9cbc6a" />
      <text x="80" y="100" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1b1b16" letterSpacing=".6">
        100% VEGETAL
      </text>
      <text x="80" y="134" textAnchor="middle" fontSize="19" fontWeight="700" fill="#e7d7c3">
        Phi Hélix
      </text>
      <text x="80" y="156" textAnchor="middle" fontSize="9" fill="#9cbc6a" letterSpacing=".4">
        21 porciones · 630 g
      </text>
    </svg>
  );
}

function Visual({ p }: { p: Product }) {
  if (p.visual === "jar") return <Jar />;
  if (p.visual === "combo")
    return (
      <div className="combo-visual">
        <Jar />
        <span className="combo-visual__plus" aria-hidden="true">
          +
        </span>
        <img src="/img/box-x7.png" alt="" loading="lazy" />
      </div>
    );
  return <img src={p.image} alt="" loading="lazy" />;
}

function ProductCard({ p }: { p: Product }) {
  const [qty, setQty] = useState(1);
  const qtyId = `qty-${p.id}`;

  return (
    <article id={p.id} className={`shop-card shop-card--${p.visual}`} aria-labelledby={`${p.id}-name`}>
      <div className="shop-card__top">
        <span className="shop-card__stock">
          <span aria-hidden="true">●</span> {PURCHASE.availability}
        </span>
        {p.badge && <span className="pack-card__pill">{p.badge}</span>}
      </div>

      <div className="shop-card__visual" role="img" aria-label={p.alt}>
        <Visual p={p} />
      </div>

      <div className="shop-card__body">
        <h3 id={`${p.id}-name`} className="shop-card__name">
          {p.name}
        </h3>
        <p className="shop-card__content">
          <strong>{p.netWeight}</strong> · {p.content}
        </p>

        <p className="shop-card__price">
          <span className="shop-card__amount">{formatCOP(p.price)}</span>
          <span className="shop-card__unit">{formatCOP(p.unitPrice)} por porción</span>
        </p>

        <div className="shop-card__buy">
          <div className="qty">
            <label htmlFor={qtyId} className="qty__label">
              Cantidad
            </label>
            <div className="qty__ctrl">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label={`Quitar una unidad de ${p.name}`}
                disabled={qty <= 1}
              >
                −
              </button>
              <input
                id={qtyId}
                type="number"
                inputMode="numeric"
                min={1}
                max={20}
                value={qty}
                onChange={(e) => {
                  const n = Math.round(Number(e.target.value));
                  setQty(Number.isFinite(n) ? Math.min(20, Math.max(1, n)) : 1);
                }}
              />
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label={`Agregar una unidad de ${p.name}`}
                disabled={qty >= 20}
              >
                +
              </button>
            </div>
          </div>
          <p className="shop-card__subtotal" aria-live="polite">
            Subtotal <strong>{formatCOP(p.price * qty)}</strong>
            <small>+ envío</small>
          </p>
        </div>

        <a
          className="btn shop-card__cta"
          href={whatsappHref(orderMessage(p, qty))}
          target="_blank"
          rel="noreferrer"
          aria-label={`Pedir por WhatsApp: ${qty} × ${p.name}, subtotal ${formatCOP(p.price * qty)} (se abre en una pestaña nueva)`}
        >
          Pedir por WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function Shop() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(".shop-card", {
        y: 24,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".shop__grid", start: "top 95%", once: true },
      });
    },
    { scope: root },
  );

  const terms = [
    { k: "Cobertura", v: PURCHASE.coverage },
    { k: "Costo de envío", v: PURCHASE.shippingCost },
    { k: "Plazo estimado", v: PURCHASE.leadTime },
    { k: "Medios de pago", v: PURCHASE.payments },
  ];

  return (
    <section ref={root} className="shop" id="tienda" aria-labelledby="tienda-title">
      <div className="shop__head">
        <p className="eyebrow eyebrow--ink">Tienda · Precios en COP</p>
        <h2 id="tienda-title" className="display">
          Elige tu <span style={{ color: "var(--terracotta)" }}>formato</span>
        </h2>
        <p>
          Todas las presentaciones traen porciones de 30 g. Elige formato y cantidad: el pedido se envía listo por
          WhatsApp y te confirmamos el total con envío antes de pagar.
        </p>
      </div>

      <div className="shop__grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>

      <dl className="shop__terms" aria-label="Condiciones de compra">
        {terms.map((t) => (
          <div key={t.k}>
            <dt>{t.k}</dt>
            <dd>{t.v}</dd>
          </div>
        ))}
      </dl>
      <p className="shop__note">
        ¿Dudas sobre entregas, pagos o cambios? <a href="#ayuda">Consulta la ayuda</a>.
      </p>
    </section>
  );
}
