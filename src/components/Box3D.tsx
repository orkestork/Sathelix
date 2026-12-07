"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { NUTRITION } from "@/lib/data";

export type BoxVariant = "x7" | "x14";
export type ViewPreset = "hero" | "front" | "side" | "nutrition" | "top";

type Props = {
  variant: BoxVariant;
  preset: ViewPreset;
  autoSpin: boolean;
  onUserInteract?: () => void;
};

// Proporciones físicas reales derivadas de los troqueles oficiales (escala protagónica)
// x7 Vertical: frente 92 mm × alto 136 mm × profundidad 120 mm
// x14 Horizontal: ancho 178 mm × alto 120 mm × profundidad 92 mm
const DIMS: Record<BoxVariant, { w: number; h: number; d: number }> = {
  x7: { w: 248, h: 348, d: 286 },
  x14: { w: 362, h: 254, d: 214 },
};

const PRESET_ANGLES: Record<BoxVariant, Record<ViewPreset, { x: number; y: number }>> = {
  x7: {
    hero: { x: -12, y: -26 },
    front: { x: -3, y: 0 },
    side: { x: -8, y: -90 },
    nutrition: { x: -5, y: 180 },
    top: { x: -72, y: -18 },
  },
  x14: {
    hero: { x: -15, y: -26 },
    front: { x: -3, y: 0 },
    side: { x: -8, y: 90 },
    nutrition: { x: -5, y: 180 },
    top: { x: -74, y: -12 },
  },
};

/** Logo compacto fiel al troquel impreso de la caja (arena Pantone 7527C + hoja Pantone 576C) */
function PackWordmark({ className, vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <svg
      viewBox="0 0 326 72"
      className={className}
      style={vertical ? { transform: "rotate(-90deg)" } : undefined}
      aria-hidden="true"
    >
      <g fill="none" stroke="#E3DFD3" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 24 16 L 24 62" />
        <path d="M 24 16 L 40 16 C 53 16, 60 23, 60 31.5 C 60 40, 52 46, 39 46 L 18 46 C 11 46, 7 43, 4 38.5" />
        <path d="M 74 15 L 74 62" />
        <path d="M 74 41 C 74 33, 81 29, 89 29 C 97 29, 102 34, 102 43 L 102 62" />
        <path d="M 118 31 L 118 62" />
        <path d="M 143 16 L 143 62" />
        <path d="M 179 16 L 179 62" />
        <path d="M 143 43 L 179 35" />
        <path d="M 195 46 L 225 46 C 225 35, 218 29, 209.5 29 C 200 29, 193 36, 193 46 C 193 56, 200.5 62.5, 211 62.5 C 217 62.5, 221.5 60.5, 224.5 57.5" />
        <path d="M 241 15 L 241 62" />
        <path d="M 257 31 L 257 62" />
        <path d="M 271 31 C 279 41, 287 51, 297 62" />
        <path d="M 297 31 C 288 41, 280 51, 271 62" />
      </g>
      <circle cx="118" cy="18.5" r="4.2" fill="#E3DFD3" />
      <circle cx="257" cy="18.5" r="4.2" fill="#E3DFD3" />
      <path d="M 206 22 C 209 11, 219 5, 229 7 C 226 18, 216 24, 206 22 Z" fill="#69923A" />
      <circle cx="309" cy="20" r="5.5" fill="none" stroke="#E3DFD3" strokeWidth="1.3" />
      <text x="309" y="22.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#E3DFD3">
        R
      </text>
    </svg>
  );
}

/** Isotipo verde Pantone 576C impreso en los paneles de la caja */
function PackLeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
      <path
        d="M 10 -52 C -24 -42, -52 -16, -52 14 C -52 44, -24 62, 10 62 C 42 62, 62 38, 62 10 C 62 -18, 40 -36, 12 -36 C -14 -36, -30 -18, -30 4 C -30 24, -14 36, 8 36 C 24 36, 34 24, 34 10 C 34 -4, 22 -14, 10 -14 C -2 -14, -8 -4, -6 10"
        fill="none"
        stroke="#69923A"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path d="M -2 78 C -2 48, 2 18, 12 -4" fill="none" stroke="#69923A" strokeWidth="12" strokeLinecap="round" />
      <path d="M -6 -50 C 4 -76, 28 -88, 56 -84 C 46 -56, 20 -40, -6 -50 Z" fill="#69923A" />
    </svg>
  );
}

/** Sello circular del empaque "DESDE LA RAÍZ · PARA TU BIENESTAR" */
function PackSeal({ size = 56 }: { size?: number }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className="box3d__seal" aria-hidden="true">
      <defs>
        <path id="pack-seal-top" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="#D6D2C4" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#69923A" strokeWidth="1" strokeOpacity="0.7" />
      <text fill="#D6D2C4" fontSize="9.2" fontWeight="700" letterSpacing="2.4">
        <textPath href="#pack-seal-top" startOffset="6%">
          DESDE LA RAÍZ · PARA TU BIENESTAR ·
        </textPath>
      </text>
      <path d="M 60 36 C 74 44, 74 70, 60 84 C 46 70, 46 44, 60 36 Z" fill="#69923A" />
      <path d="M 60 44 L 60 80" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Código de barras decorativo fiel al panel lateral */
function Barcode() {
  const bars = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2];
  return (
    <div className="box3d__barcode" aria-hidden="true">
      <div className="box3d__bars">
        {bars.map((w, i) => (
          <span key={i} style={{ width: w }} />
        ))}
      </div>
      <small>7 709815 080480</small>
    </div>
  );
}

export default function Box3D({ variant, preset, autoSpin, onUserInteract }: Props) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const lastPtr = useRef({ x: 0, y: 0 });
  // Arranca girada -165° para hacer una entrada 3D cinematográfica hasta su ángulo 3/4 frontal
  const rot = useRef({ x: -24, y: -165 });
  const target = useRef<{ x: number; y: number } | null>({
    x: PRESET_ANGLES[variant][preset].x,
    y: PRESET_ANGLES[variant][preset].y,
  });
  const vel = useRef({ x: 0, y: 0 });
  const autoRef = useRef(autoSpin);
  const userMoved = useRef(false);
  const didMount = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    autoRef.current = autoSpin;
    if (autoSpin) userMoved.current = true;
  }, [autoSpin]);

  // Suavemente gira hacia el ángulo seleccionado cuando cambia el preset o el formato de caja
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    const next = PRESET_ANGLES[variant][preset];
    const curY = rot.current.y;
    const mod = ((next.y - curY + 540) % 360) - 180;
    target.current = { x: next.x, y: curY + mod };
    vel.current = { x: 0, y: 0 };
    if (preset !== "hero") userMoved.current = true;
    else userMoved.current = false;
  }, [variant, preset]);

  // Bucle de animación 60/120fps con entrada 3D cinematográfica, inercia real y brillo UV dinámico
  useEffect(() => {
    let raf = 0;
    let idleStart: number | null = null;
    const tick = (now: number) => {
      if (!dragging.current) {
        if (target.current) {
          const dx = target.current.x - rot.current.x;
          const dy = target.current.y - rot.current.y;
          rot.current.x += dx * 0.075;
          rot.current.y += dy * 0.075;
          if (Math.abs(dx) < 0.12 && Math.abs(dy) < 0.12) {
            rot.current.x = target.current.x;
            rot.current.y = target.current.y;
            target.current = null;
            idleStart = now;
          }
        } else {
          if (Math.abs(vel.current.x) > 0.01 || Math.abs(vel.current.y) > 0.01) {
            rot.current.x = Math.max(-84, Math.min(84, rot.current.x + vel.current.x));
            rot.current.y += vel.current.y;
            vel.current.x *= 0.92;
            vel.current.y *= 0.92;
          } else if (autoRef.current) {
            rot.current.y += 0.34;
          } else if (!userMoved.current) {
            if (idleStart === null) idleStart = now;
            const elapsed = (now - idleStart) * 0.001;
            const base = PRESET_ANGLES[variant].hero;
            rot.current.y = base.y + Math.sin(elapsed * 0.65) * 9;
            rot.current.x = base.x + Math.sin(elapsed * 0.45) * 2.5;
          }
        }
      }

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${rot.current.x.toFixed(2)}deg) rotateY(${rot.current.y.toFixed(2)}deg)`;
        const glossX = 50 + Math.sin((rot.current.y * Math.PI) / 180) * 42;
        const glossY = 30 + Math.sin((rot.current.x * Math.PI) / 180) * 30;
        cubeRef.current.style.setProperty("--gx", `${glossX.toFixed(1)}%`);
        cubeRef.current.style.setProperty("--gy", `${glossY.toFixed(1)}%`);
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [variant]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    userMoved.current = true;
    setIsDragging(true);
    target.current = null;
    vel.current = { x: 0, y: 0 };
    lastPtr.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    onUserInteract?.();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPtr.current.x;
    const dy = e.clientY - lastPtr.current.y;
    lastPtr.current = { x: e.clientX, y: e.clientY };
    rot.current.y += dx * 0.55;
    rot.current.x = Math.max(-84, Math.min(84, rot.current.x - dy * 0.45));
    vel.current = { x: -dy * 0.18, y: dx * 0.28 };
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const { w, h, d } = DIMS[variant];
  const isX7 = variant === "x7";

  return (
    <div
      className={`box3d__viewport ${isDragging ? "is-dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="application"
      aria-label={`Modelo 3D interactivo de la caja Phi Hélix ${isX7 ? "x 7 sachets" : "x 14 sachets"}. Arrastra para rotar 360 grados.`}
    >
      <div
        ref={cubeRef}
        className={`box3d__cube box3d__cube--${variant}`}
        style={
          {
            "--bw": `${w}px`,
            "--bh": `${h}px`,
            "--bd": `${d}px`,
          } as React.CSSProperties
        }
      >
        {/* ══════════════ CARA FRONTAL ══════════════ */}
        <div className="box3d__face box3d__face--front">
          <div className="box3d__uv-sheen" />
          {isX7 ? (
            <div className="pack-front pack-front--x7">
              <div className="pack-band">
                <strong>BATIDO NUTRICIONAL 100% VEGETAL</strong>
                <span>Alimentación Ayurveda</span>
              </div>

              <PackWordmark className="pack-front__logo" />

              <div className="pack-front__mid">
                <div className="pack-seven">
                  <span className="pack-seven__num">7</span>
                  <div className="pack-seven__copy">
                    <b>INGREDIENTES</b>
                    <b>VEGETALES</b>
                    <em>100% vegetal</em>
                  </div>
                </div>
                <p className="pack-front__desc">
                  Alimento en polvo de origen vegetal a base de marañón.
                  <br />
                  Variedad: Avena
                </p>
              </div>

              <div className="pack-front__seal-row">
                <PackSeal size={62} />
              </div>

              <div className="pack-front__foot">
                <span className="pack-check" aria-hidden="true">
                  ✓
                </span>
                <div className="pack-net">
                  <span>Contenido Neto 210 g</span>
                  <strong>7 sachets de 30 g c/u</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="pack-front pack-front--x14">
              <div className="pack-x14-diag" />
              <div className="pack-x14-main">
                <div className="pack-x14-top">
                  <div className="pack-band pack-band--sm">
                    <strong>BATIDO NUTRICIONAL 100% VEGETAL</strong>
                    <span>Alimentación Ayurveda</span>
                  </div>
                  <PackLeafMark className="pack-corner-mark" />
                </div>

                <div className="pack-x14-center">
                  <div className="pack-x14-left">
                    <PackWordmark className="pack-x14-logo" />
                    <span className="pack-subtitle">Alimentación Milenaria</span>
                    <div className="pack-seven pack-seven--sm">
                      <span className="pack-seven__num">7</span>
                      <div className="pack-seven__copy">
                        <b>INGREDIENTES</b>
                        <b>VEGETALES</b>
                        <em>100% vegetal</em>
                      </div>
                    </div>
                  </div>
                  <div className="pack-x14-right">
                    <p className="pack-kicker-green">NUTRICIÓN BASADA EN PLANTAS PARA</p>
                    <p className="pack-kicker-big">TODOS LOS DÍAS</p>
                    <p className="pack-mini-copy">
                      Phi Hélix combina siete ingredientes de origen vegetal en un solo alimento para disfrutar cada día.
                    </p>
                  </div>
                </div>

                <div className="pack-front__foot">
                  <PackSeal size={42} />
                  <div className="pack-net">
                    <span>Contenido Neto 420 g</span>
                    <strong>14 sachets de 30 g c/u</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ══════════════ CARA DERECHA (MENSAJE + CÓDIGO DE BARRAS) ══════════════ */}
        <div className="box3d__face box3d__face--right">
          <div className="box3d__uv-sheen" />
          <div className="pack-side">
            <div className="pack-side__head">
              <div>
                <PackWordmark className="pack-side__logo" />
                <span className="pack-subtitle">Alimentación Milenaria</span>
              </div>
              <PackLeafMark className="pack-corner-mark" />
            </div>

            <div className="pack-side__claim">
              <p className="pack-kicker-green">NUTRICIÓN BASADA EN PLANTAS PARA</p>
              <p className="pack-kicker-big">TODOS LOS DÍAS</p>
              <p className="pack-mini-copy">
                Phi Hélix combina siete ingredientes de origen vegetal en un solo alimento para disfrutar cada día.
              </p>
            </div>

            <div className="pack-side__bottom">
              <span className="pack-url-pill">www.phihelix.co</span>
              <Barcode />
            </div>
          </div>
        </div>

        {/* ══════════════ CARA IZQUIERDA (INGREDIENTES + BENEFICIOS + CONTACTO) ══════════════ */}
        <div className="box3d__face box3d__face--left">
          <div className="box3d__uv-sheen" />
          <div className="pack-side pack-side--info">
            <div className="pack-side__head">
              <PackLeafMark className="pack-corner-mark" />
              <div style={{ textAlign: "right" }}>
                <PackWordmark className="pack-side__logo" />
                <span className="pack-subtitle">Alimentación Milenaria</span>
              </div>
            </div>

            <div className="pack-info-block">
              <h5>CARACTERÍSTICAS Y BENEFICIOS</h5>
              <ul>
                <li>Sin conservantes ni aditivos artificiales</li>
                <li>Fácil de preparar</li>
                <li>Sin azúcares añadidos</li>
              </ul>
            </div>

            <div className="pack-info-block">
              <h5>INGREDIENTES</h5>
              <p>
                Marañón, Avena, Cacao, Quinoa, Linaza, Chía y Canela. Alimento en polvo 100% vegetal.
              </p>
            </div>

            <div className="pack-side__bottom">
              <div className="pack-contact-mini">
                <strong>+57 311 511 4867</strong>
                <span>@PhiHelix · Bogotá, Colombia</span>
              </div>
              <span className="pack-co-badge">CO</span>
            </div>
          </div>
        </div>

        {/* ══════════════ CARA TRASERA (TABLA NUTRICIONAL + MODO DE USO) ══════════════ */}
        <div className="box3d__face box3d__face--back">
          <div className="box3d__uv-sheen" />
          <div className="pack-back">
            <div className="pack-back__left">
              <PackLeafMark className="pack-back__mark" />
              <PackWordmark className="pack-back__logo" />
              <h5>MODO DE USO</h5>
              <p>
                Mezcle un sobre (30 g) en 250 ml de agua y licúe o agite bien hasta obtener una preparación homogénea.
              </p>
              <span className="pack-url-pill">www.phihelix.co</span>
            </div>

            <div className="pack-nutri">
              <div className="pack-nutri__title">Información nutricional</div>
              <div className="pack-nutri__sub">
                Porción: 30 g en 250 ml · {isX7 ? "7 porciones" : "14 porciones"}
              </div>
              <table>
                <thead>
                  <tr>
                    <th />
                    <th>100 ml</th>
                    <th>Porción</th>
                  </tr>
                </thead>
                <tbody>
                  {NUTRITION.slice(0, 8).map((row) => (
                    <tr key={row.label}>
                      <td>{row.label.replace(" (kcal)", "").replace(" (g)", "").replace(" (mg)", "")}</td>
                      <td>{row.per100}</td>
                      <td>{row.perServing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ══════════════ TAPA SUPERIOR ══════════════ */}
        <div className="box3d__face box3d__face--top">
          <div className="box3d__uv-sheen" />
          <div className="pack-top">
            <div className="pack-band pack-band--top">
              <strong>BATIDO NUTRICIONAL 100% VEGETAL</strong>
              <span>Alimentación Ayurveda</span>
            </div>
            <div className="pack-top__body">
              <div className="pack-top__left">
                <PackSeal size={48} />
                <div className="pack-seven pack-seven--sm">
                  <span className="pack-seven__num">7</span>
                  <div className="pack-seven__copy">
                    <b>INGREDIENTES</b>
                    <b>VEGETALES</b>
                    <em>100% vegetal</em>
                  </div>
                </div>
              </div>
              <div className="pack-top__right">
                <PackWordmark className="pack-top__logo" />
                <span className="pack-subtitle">
                  {isX7 ? "7 sachets · 210 g" : "14 sachets · 420 g"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════ BASE INFERIOR ══════════════ */}
        <div className="box3d__face box3d__face--bottom">
          <div className="pack-bottom">
            <PackLeafMark className="pack-corner-mark" />
            <PackWordmark className="pack-side__logo" />
            <span>Hecho en Colombia · Bogotá</span>
          </div>
        </div>
      </div>

      {/* Sombra suave de contacto debajo de la caja */}
      <div className="box3d__shadow" aria-hidden="true" />
    </div>
  );
}
