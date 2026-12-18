"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  createBoxMaterials,
  createCardboardBumpMap,
  loadBrandLogos,
  type BoxVariant,
} from "@/lib/boxTextures";

export type ViewPreset = "hero" | "front" | "side" | "nutrition" | "top";

type Props = {
  variant: BoxVariant;
  preset: ViewPreset;
  autoSpin: boolean;
  onUserInteract?: () => void;
  /** Se llama cuando el empaque 3D ya está montado y visible. */
  onReady?: () => void;
  /** Se llama si WebGL no está disponible o el 3D falla. */
  onError?: () => void;
};

// Dimensiones físicas en unidades 3D fieles a los troqueles
const DIMS: Record<BoxVariant, [number, number, number]> = {
  x7: [1.68, 2.42, 2.02],
  x14: [2.66, 1.84, 1.5],
};

const PRESETS: Record<ViewPreset, { x: number; y: number }> = {
  hero: { x: 0.2, y: -0.52 },
  front: { x: 0.06, y: 0 },
  side: { x: 0.08, y: -Math.PI / 2 },
  nutrition: { x: 0.06, y: Math.PI },
  top: { x: 1.08, y: -0.25 },
};

function createGlowDotTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(255, 248, 224, 0.95)");
  g.addColorStop(0.4, "rgba(215, 179, 107, 0.65)");
  g.addColorStop(0.75, "rgba(125, 168, 74, 0.18)");
  g.addColorStop(1, "rgba(125, 168, 74, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function ThreeBoxHero({ variant, preset, autoSpin, onUserInteract, onReady, onError }: Props) {
  const callbacks = useRef({ onReady, onError });
  useEffect(() => {
    callbacks.current = { onReady, onError };
  }, [onReady, onError]);

  const hostRef = useRef<HTMLDivElement>(null);
  const [draggingUI, setDraggingUI] = useState(false);

  const stateRef = useRef({
    variant,
    autoSpin,
    dragging: false,
    userMoved: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.36,
    rotY: -1.45,
    velX: 0,
    velY: 0,
    targetX: PRESETS[preset].x as number | null,
    targetY: PRESETS[preset].y as number | null,
    pointerNX: 0,
    pointerNY: 0,
    camZ: 10.4,
    camY: 0.9,
    boxY: -0.5,
    emergeScale: 0.84,
    swapScale: 1,
    swapping: false,
    pendingVariant: null as BoxVariant | null,
  });

  const sceneRefs = useRef<{
    meshes?: Record<BoxVariant, THREE.Mesh>;
  }>({});

  useEffect(() => {
    stateRef.current.autoSpin = autoSpin;
    if (autoSpin) stateRef.current.userMoved = true;
  }, [autoSpin]);

  const didMountPreset = useRef(false);
  useEffect(() => {
    if (!didMountPreset.current) {
      didMountPreset.current = true;
      return;
    }
    const s = stateRef.current;
    const goal = PRESETS[preset];
    const twoPi = Math.PI * 2;
    const diff = ((((goal.y - s.rotY) % twoPi) + Math.PI * 3) % twoPi) - Math.PI;
    s.targetX = goal.x;
    s.targetY = s.rotY + diff;
    s.velX = 0;
    s.velY = 0;
    s.userMoved = preset !== "hero";
  }, [preset]);

  const didMountVariant = useRef(false);
  useEffect(() => {
    if (!didMountVariant.current) {
      didMountVariant.current = true;
      return;
    }
    const s = stateRef.current;
    s.variant = variant;
    s.pendingVariant = variant;
    s.swapping = true;
    s.userMoved = false;
    s.targetX = PRESETS.hero.x;
    s.targetY = PRESETS.hero.y - Math.PI * 0.55;
  }, [variant]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Sin WebGL: el hero conserva la imagen estática del empaque
      callbacks.current.onError?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, stateRef.current.camY, stateRef.current.camZ);

    // Iluminación de estudio limpia sobre fondo oscuro verdoso
    const ambient = new THREE.HemisphereLight(0xdfeecf, 0x0a1108, 0.78);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.5);
    keyLight.position.set(3.8, 6.2, 5.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 6;
    scene.add(keyLight);

    const greenRim = new THREE.DirectionalLight(0x8bc34a, 2.25);
    greenRim.position.set(-4.6, 2.6, -3.6);
    scene.add(greenRim);

    const goldFill = new THREE.PointLight(0xd7b36b, 2.1, 14);
    goldFill.position.set(2.5, -0.4, 3.4);
    scene.add(goldFill);

    // Suelo receptor de sombra suave
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.4 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.92;
    floor.receiveShadow = true;
    scene.add(floor);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const bumpMap = createCardboardBumpMap();
    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);

    const geos: Record<BoxVariant, THREE.BoxGeometry> = {
      x7: new THREE.BoxGeometry(...DIMS.x7),
      x14: new THREE.BoxGeometry(...DIMS.x14),
    };
    let mats: Record<BoxVariant, THREE.MeshPhysicalMaterial[]> | null = null;
    let disposed = false;

    const mountBoxes = () => {
      if (disposed) return;
      mats = {
        x7: createBoxMaterials("x7", bumpMap, maxAniso),
        x14: createBoxMaterials("x14", bumpMap, maxAniso),
      };
      const meshes: Record<BoxVariant, THREE.Mesh> = {
        x7: new THREE.Mesh(geos.x7, mats.x7),
        x14: new THREE.Mesh(geos.x14, mats.x14),
      };
      (Object.keys(meshes) as BoxVariant[]).forEach((k) => {
        meshes[k].castShadow = true;
        meshes[k].receiveShadow = true;
        meshes[k].visible = k === stateRef.current.variant;
        pivot.add(meshes[k]);
      });
      sceneRefs.current = { meshes };
      // Espera un frame para que la caja ya esté pintada antes de ocultar la imagen de respaldo
      requestAnimationFrame(() => {
        if (!disposed) callbacks.current.onReady?.();
      });
    };

    loadBrandLogos()
      .then(mountBoxes)
      .catch(() => {
        if (!disposed) callbacks.current.onError?.();
      });

    // Partículas ambientales suaves y sutiles
    const dotTex = createGlowDotTexture();
    const particleCount = 48;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.2;
      pPositions[i * 3] = Math.cos(theta) * r;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = Math.sin(theta) * r - 0.6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      map: dotTex,
      color: 0xe6d3a3,
      size: 0.11,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    let raf = 0;
    const t0 = performance.now();
    let idleStart: number | null = null;

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const s = stateRef.current;
      const elapsed = (now - t0) * 0.001;

      // Encuadre limpio, centrado y proporcionado en cualquier viewport (móvil, tablet y escritorio)
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const aspect = w / h;
      let desiredZ = w < 760 ? 9.4 : 8.2;
      if (aspect < 0.9) {
        // Evita que la caja (sobre todo x14 horizontal) se recorte a los lados en móviles angostos
        const targetHalfW = s.variant === "x14" ? 1.85 : 1.52;
        const neededZ = targetHalfW / (Math.tan((32 * Math.PI) / 360) * Math.max(aspect, 0.42));
        desiredZ = Math.max(desiredZ, neededZ);
      }
      s.camZ += (desiredZ - s.camZ) * 0.06;
      s.camY += (0.28 - s.camY) * 0.055;
      s.boxY += (0.08 - s.boxY) * 0.06;
      s.emergeScale += (1 - s.emergeScale) * 0.065;

      const camTargetX = s.pointerNX * 0.2;
      const camTargetY = s.camY - s.pointerNY * 0.14;
      camera.position.x += (camTargetX - camera.position.x) * 0.05;
      camera.position.y += (camTargetY - camera.position.y) * 0.05;
      camera.position.z = s.camZ;
      camera.lookAt(0, 0.06, 0);

      // Cambio animado entre x7 y x14
      if (s.swapping) {
        s.swapScale += (0.76 - s.swapScale) * 0.22;
        if (s.swapScale < 0.8 && s.pendingVariant && sceneRefs.current.meshes) {
          const v = s.pendingVariant;
          sceneRefs.current.meshes.x7.visible = v === "x7";
          sceneRefs.current.meshes.x14.visible = v === "x14";
          s.pendingVariant = null;
          s.swapping = false;
          s.targetY = PRESETS.hero.y;
          s.targetX = PRESETS.hero.x;
        }
      } else {
        s.swapScale += (1 - s.swapScale) * 0.14;
      }

      // Rotación e interacción 360°
      if (!s.dragging) {
        if (s.targetX !== null && s.targetY !== null) {
          const dx = s.targetX - s.rotX;
          const dy = s.targetY - s.rotY;
          s.rotX += dx * 0.068;
          s.rotY += dy * 0.068;
          if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
            s.rotX = s.targetX;
            s.rotY = s.targetY;
            s.targetX = null;
            s.targetY = null;
            idleStart = now;
          }
        } else if (Math.abs(s.velX) > 0.0004 || Math.abs(s.velY) > 0.0004) {
          s.rotX = Math.max(-1.35, Math.min(1.35, s.rotX + s.velX));
          s.rotY += s.velY;
          s.velX *= 0.93;
          s.velY *= 0.93;
        } else if (s.autoSpin) {
          s.rotY += 0.0075;
        } else if (!s.userMoved) {
          if (idleStart === null) idleStart = now;
          const idleT = (now - idleStart) * 0.001;
          s.rotY = PRESETS.hero.y + Math.sin(idleT * 0.6) * 0.24;
          s.rotX = PRESETS.hero.x + Math.cos(idleT * 0.45) * 0.04;
        }
      }

      pivot.position.set(0, s.boxY + Math.sin(elapsed * 1.35) * 0.055, 0);
      pivot.rotation.set(s.rotX, s.rotY, 0);
      pivot.scale.setScalar(s.emergeScale * s.swapScale);

      particles.rotation.y = elapsed * 0.035;
      particles.position.y = Math.sin(elapsed * 0.45) * 0.1;

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      Object.values(geos).forEach((g) => g.dispose());
      if (mats) {
        Object.values(mats)
          .flat()
          .forEach((m) => {
            m.map?.dispose();
            m.clearcoatMap?.dispose();
            m.roughnessMap?.dispose();
            m.dispose();
          });
      }
      dotTex.dispose();
      bumpMap.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.userMoved = true;
    s.targetX = null;
    s.targetY = null;
    s.velX = 0;
    s.velY = 0;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    setDraggingUI(true);
    onUserInteract?.();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    s.pointerNX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    s.pointerNY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;

    const ry = dx * 0.0082;
    const rx = dy * 0.0068;
    s.rotY += ry;
    s.rotX = Math.max(-1.35, Math.min(1.35, s.rotX + rx));
    s.velY = ry;
    s.velX = rx;
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = false;
    setDraggingUI(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={hostRef}
      className={`webgl-hero__canvas ${draggingUI ? "is-dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label={`Empaque 3D interactivo Phi Hélix ${variant === "x7" ? "Caja x 7" : "Caja x 14"}. Arrastra para rotar 360 grados.`}
    />
  );
}
