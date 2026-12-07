"use client";

import { useState } from "react";
import { PRESENTATIONS } from "@/lib/data";
import Box3D, { type BoxVariant, type ViewPreset } from "./Box3D";

const VIEWS: { id: ViewPreset; label: string }[] = [
  { id: "hero", label: "3/4" },
  { id: "front", label: "Frente" },
  { id: "side", label: "Lateral" },
  { id: "nutrition", label: "Nutrición" },
  { id: "top", label: "Tapa" },
];

export default function Packaging3D() {
  const [variant, setVariant] = useState<BoxVariant>("x7");
  const [preset, setPreset] = useState<ViewPreset>("hero");
  const [autoSpin, setAutoSpin] = useState(false);

  const activePack = PRESENTATIONS.find((p) => p.id === variant) ?? PRESENTATIONS[0];

  const selectView = (v: ViewPreset) => {
    setAutoSpin(false);
    setPreset(v);
  };

  return (
    <section className="studio3d" id="empaque" aria-label="Explora el empaque en 360 grados">
      <div className="studio3d__inner">
        <div className="studio3d__copy">
          <p className="eyebrow" style={{ color: "var(--terracotta)" }}>
            Empaque interactivo · 360°
          </p>
          <h2 className="display">
            Conoce cada cara <span className="outline">de la caja</span>
          </h2>
          <p className="studio3d__lead">
            Arrastra el empaque libremente en 360° o selecciona una vista para revisar los ingredientes, el modo de uso
            y la tabla nutricional oficial.
          </p>

          <div className="studio3d__switcher" role="tablist" aria-label="Formato de caja">
            {PRESENTATIONS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={variant === pack.id}
                className={`studio3d__tab ${variant === pack.id ? "is-active" : ""}`}
                onClick={() => {
                  setVariant(pack.id);
                  setPreset("hero");
                  setAutoSpin(false);
                }}
              >
                <strong>{pack.id === "x7" ? "Caja Display x 7" : "Caja Display x 14"}</strong>
                <span>{pack.netWeight} · {pack.format.replace("Caja Display ", "")}</span>
              </button>
            ))}
          </div>

          <div className="studio3d__angles" role="group" aria-label="Vistas rápidas 3D">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`hero__angle ${!autoSpin && preset === v.id ? "is-active" : ""}`}
                onClick={() => selectView(v.id)}
              >
                {v.label}
              </button>
            ))}
            <button
              type="button"
              className={`hero__angle ${autoSpin ? "is-active" : ""}`}
              onClick={() => setAutoSpin((s) => !s)}
              aria-pressed={autoSpin}
            >
              {autoSpin ? "Pausar 360°" : "↻ Auto 360°"}
            </button>
          </div>

          <p className="studio3d__spec">
            <strong>{activePack.perSachet}</strong> · Acabado negro mate con brillo UV selectivo y empaque de alta
            barrera.
          </p>
        </div>

        <div className="studio3d__stage">
          <div className="studio3d__aura" aria-hidden="true" />
          <Box3D
            variant={variant}
            preset={preset}
            autoSpin={autoSpin}
            onUserInteract={() => setAutoSpin(false)}
          />
          <span className="studio3d__hint" aria-hidden="true">
            ↻ Arrastra para girar 360°
          </span>
        </div>
      </div>
    </section>
  );
}
