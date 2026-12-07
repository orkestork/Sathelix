import * as THREE from "three";
import { NUTRITION } from "./data";

export type BoxVariant = "x7" | "x14";

type FaceBundle = {
  map: THREE.CanvasTexture;
  clearcoatMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
};

const BG_DARK = "#121211";
const GREEN = "#69923A";
const GREEN_LIGHT = "#7DA84A";
const SAND = "#DDD8CA";
const WHITE = "#F6F3EA";

// Assets reales del logo oficial Phi Hélix® (precargados antes de pintar las caras 3D)
type BrandImageCache = {
  wordmark: HTMLImageElement | null;
  wordmarkMask: HTMLCanvasElement | null;
  emblem: HTMLImageElement | null;
  promise: Promise<void> | null;
};
const BRAND_CACHE: BrandImageCache = {
  wordmark: null,
  wordmarkMask: null,
  emblem: null,
  promise: null,
};

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function makeWhiteMask(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, c.width, c.height);
  return c;
}

export function loadBrandLogos(): Promise<void> {
  if (BRAND_CACHE.promise) return BRAND_CACHE.promise;
  BRAND_CACHE.promise = Promise.all([
    loadImg("/img/logo-wordmark-box.png"),
    loadImg("/img/logo-emblem-green.png"),
  ]).then(([wm, em]) => {
    BRAND_CACHE.wordmark = wm;
    BRAND_CACHE.wordmarkMask = wm ? makeWhiteMask(wm) : null;
    BRAND_CACHE.emblem = em;
  });
  return BRAND_CACHE.promise;
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  return { c, ctx };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/** Dibuja el logotipo oficial Phi Hélix® (PNG real precargado, con respaldo vectorial) en Canvas 2D */
function drawWordmark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  targetWidth: number,
  inkColor = SAND,
  leafColor = GREEN_LIGHT,
) {
  const isUvMask = inkColor.toUpperCase() === "#FFFFFF" && leafColor.toUpperCase() === "#FFFFFF";
  const img = isUvMask ? BRAND_CACHE.wordmarkMask : BRAND_CACHE.wordmark;
  if (img) {
    const natW = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
    const natH = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
    const drawH = targetWidth * (natH / Math.max(natW, 1));
    ctx.drawImage(img, x, y, targetWidth, drawH);
    return;
  }

  const s = targetWidth / 326;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;
  ctx.lineWidth = 7.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const strokePath = (d: string) => ctx.stroke(new Path2D(d));
  const fillPath = (d: string) => ctx.fill(new Path2D(d));

  // P con rasgo Phi
  strokePath("M 24 16 L 24 62");
  strokePath("M 24 16 L 40 16 C 53 16, 60 23, 60 31.5 C 60 40, 52 46, 39 46 L 18 46 C 11 46, 7 43, 4 38.5");
  // h
  strokePath("M 74 15 L 74 62");
  strokePath("M 74 41 C 74 33, 81 29, 89 29 C 97 29, 102 34, 102 43 L 102 62");
  // i
  strokePath("M 118 31 L 118 62");
  ctx.beginPath();
  ctx.arc(118, 18.5, 4.4, 0, Math.PI * 2);
  ctx.fill();
  // H inclinada
  strokePath("M 143 16 L 143 62");
  strokePath("M 179 16 L 179 62");
  strokePath("M 143 43 L 179 35");
  // e
  strokePath("M 195 46 L 225 46 C 225 35, 218 29, 209.5 29 C 200 29, 193 36, 193 46 C 193 56, 200.5 62.5, 211 62.5 C 217 62.5, 221.5 60.5, 224.5 57.5");
  // l
  strokePath("M 241 15 L 241 62");
  // i
  strokePath("M 257 31 L 257 62");
  ctx.beginPath();
  ctx.arc(257, 18.5, 4.4, 0, Math.PI * 2);
  ctx.fill();
  // x
  strokePath("M 271 31 C 279 41, 287 51, 297 62");
  strokePath("M 297 31 C 288 41, 280 51, 271 62");

  // Hoja sobre la "e"
  ctx.fillStyle = leafColor;
  fillPath("M 206 22 C 209 11, 219 5, 229 7 C 226 18, 216 24, 206 22 Z");

  // Símbolo ®
  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(309, 20, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = "700 7.5px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("R", 309, 20.5);

  ctx.restore();
}

/** Dibuja el isotipo oficial Phi Hélix® (PNG real precargado, con respaldo vectorial) */
function drawPhiMark(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color = GREEN_LIGHT) {
  if (BRAND_CACHE.emblem) {
    const img = BRAND_CACHE.emblem;
    const drawH = size * 0.92;
    const drawW = drawH * (img.naturalWidth / Math.max(img.naturalHeight, 1));
    ctx.save();
    if (color.startsWith("rgba")) {
      const m = color.match(/,\s*([0-9.]+)\s*\)$/);
      if (m) ctx.globalAlpha = Number(m[1]);
    }
    ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
    ctx.restore();
    return;
  }

  const s = size / 200;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.stroke(
    new Path2D(
      "M 10 -52 C -24 -42, -52 -16, -52 14 C -52 44, -24 62, 10 62 C 42 62, 62 38, 62 10 C 62 -18, 40 -36, 12 -36 C -14 -36, -30 -18, -30 4 C -30 24, -14 36, 8 36 C 24 36, 34 24, 34 10 C 34 -4, 22 -14, 10 -14 C -2 -14, -8 -4, -6 10",
    ),
  );
  ctx.stroke(new Path2D("M -2 78 C -2 48, 2 18, 12 -4"));
  ctx.fill(new Path2D("M -6 -50 C 4 -76, 28 -88, 56 -84 C 46 -56, 20 -40, -6 -50 Z"));
  ctx.restore();
}

/** Dibuja el sello circular "DESDE LA RAÍZ · PARA TU BIENESTAR" */
function drawCircularSeal(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, color = SAND, leaf = GREEN_LIGHT) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = Math.max(1.5, radius * 0.025);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = leaf;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.58, 0, Math.PI * 2);
  ctx.stroke();

  // Texto circular
  ctx.globalAlpha = 0.92;
  ctx.fillStyle = color;
  ctx.font = `700 ${Math.round(radius * 0.165)}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const topText = "DESDE LA RAÍZ";
  const botText = "PARA TU BIENESTAR";
  const textR = radius * 0.79;

  for (let i = 0; i < topText.length; i++) {
    const angle = (i - (topText.length - 1) / 2) * 0.175;
    ctx.save();
    ctx.rotate(angle);
    ctx.fillText(topText[i], 0, -textR);
    ctx.restore();
  }
  for (let i = 0; i < botText.length; i++) {
    const angle = ((botText.length - 1) / 2 - i) * 0.145;
    ctx.save();
    ctx.rotate(angle);
    ctx.fillText(botText[i], 0, textR);
    ctx.restore();
  }

  // Hoja central
  ctx.fillStyle = leaf;
  ctx.beginPath();
  ctx.moveTo(0, -radius * 0.36);
  ctx.bezierCurveTo(radius * 0.24, -radius * 0.18, radius * 0.24, radius * 0.18, 0, radius * 0.38);
  ctx.bezierCurveTo(-radius * 0.24, radius * 0.18, -radius * 0.24, -radius * 0.18, 0, -radius * 0.36);
  ctx.fill();

  ctx.strokeStyle = BG_DARK;
  ctx.lineWidth = Math.max(1.8, radius * 0.045);
  ctx.beginPath();
  ctx.moveTo(0, -radius * 0.22);
  ctx.lineTo(0, radius * 0.32);
  ctx.stroke();

  ctx.restore();
}

function drawBarcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 8);
  ctx.fillStyle = "#F4F1E8";
  ctx.fill();

  const pattern = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3, 1, 2];
  const padX = w * 0.08;
  const barWTotal = w - padX * 2;
  const sum = pattern.reduce((a, b) => a + b + 1, 0);
  let cur = x + padX;
  ctx.fillStyle = "#111111";
  for (const unit of pattern) {
    const bw = (unit / sum) * barWTotal;
    ctx.fillRect(cur, y + h * 0.12, bw, h * 0.64);
    cur += ((unit + 1) / sum) * barWTotal;
  }

  ctx.fillStyle = "#111111";
  ctx.font = `600 ${Math.round(h * 0.16)}px monospace`;
  ctx.textAlign = "center";
  ctx.fillText("7 709815 080480", x + w / 2, y + h * 0.91);
  ctx.restore();
}

function paintCardboardBase(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#191918");
  g.addColorStop(0.5, "#121211");
  g.addColorStop(1, "#0E0E0D");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Sutil micro-grano de cartón laminado negro mate
  ctx.fillStyle = "rgba(255,255,255,0.015)";
  for (let i = 0; i < 1800; i++) {
    const px = (i * 7919) % w;
    const py = (i * 104729) % h;
    ctx.fillRect(px, py, 2, 2);
  }
}

function finalizeBundle(
  albedoCanvas: HTMLCanvasElement,
  uvCanvas: HTMLCanvasElement,
  maxAnisotropy: number,
): FaceBundle {
  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const clearcoatMap = new THREE.CanvasTexture(uvCanvas);
  clearcoatMap.anisotropy = maxAnisotropy;

  // Roughness map inverso al UV mask: donde hay brillo UV (blanco) -> roughness bajo (oscuro = brillante),
  // donde es cartón mate (negro) -> roughness alto (claro = mate aterciopelado).
  const { c: rCanvas, ctx: rCtx } = makeCanvas(uvCanvas.width, uvCanvas.height);
  rCtx.fillStyle = "#D4D4D4"; // ~0.83 roughness mate
  rCtx.fillRect(0, 0, rCanvas.width, rCanvas.height);
  rCtx.globalCompositeOperation = "difference";
  rCtx.drawImage(uvCanvas, 0, 0);
  // Mantener un piso mínimo realista para el barniz UV (~0.16)
  rCtx.globalCompositeOperation = "lighter";
  rCtx.fillStyle = "#222222";
  rCtx.fillRect(0, 0, rCanvas.width, rCanvas.height);

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  return { map, clearcoatMap, roughnessMap };
}

/** Textura bump procedural muy sutil para el cartón mate */
export function createCardboardBumpMap(): THREE.CanvasTexture {
  const { c, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6500; i++) {
    const x = (i * 3571) % 256;
    const y = (i * 7907) % 256;
    const v = 114 + ((i * 17) % 28);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function buildFrontFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 900 : 1280;
  const h = isX7 ? 1260 : 900;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  if (isX7) {
    // Banda verde superior redondeada (Pantone 576C + Brillo UV Screen)
    const bandW = w * 0.84;
    const bandX = (w - bandW) / 2;
    const bandH = 195;
    roundRect(ctx, bandX, -24, bandW, bandH + 24, 34);
    const bg = ctx.createLinearGradient(bandX, 0, bandX + bandW, bandH);
    bg.addColorStop(0, "#75A042");
    bg.addColorStop(1, "#5E8532");
    ctx.fillStyle = bg;
    ctx.fill();

    roundRect(uvCtx, bandX, -24, bandW, bandH + 24, 34);
    uvCtx.fillStyle = "#FFFFFF";
    uvCtx.fill();

    ctx.fillStyle = WHITE;
    ctx.textAlign = "center";
    ctx.font = "700 31px system-ui, sans-serif";
    ctx.fillText("BATIDO NUTRICIONAL 100% VEGETAL", w / 2, 92);
    ctx.font = "500 28px system-ui, sans-serif";
    ctx.fillStyle = "rgba(246,243,234,0.92)";
    ctx.fillText("Alimentación Ayurveda", w / 2, 142);

    // Logotipo Phi Hélix® (también con brillo UV selectivo!)
    drawWordmark(ctx, w * 0.11, 275, w * 0.78, SAND, GREEN_LIGHT);
    drawWordmark(uvCtx, w * 0.11, 275, w * 0.78, "#FFFFFF", "#FFFFFF");

    // Bloque 7 INGREDIENTES VEGETALES
    ctx.fillStyle = GREEN_LIGHT;
    ctx.textAlign = "left";
    ctx.font = "800 148px system-ui, sans-serif";
    ctx.fillText("7", 72, 622);
    uvCtx.fillStyle = "#FFFFFF";
    uvCtx.font = "800 148px system-ui, sans-serif";
    uvCtx.fillText("7", 72, 622);

    ctx.fillStyle = SAND;
    ctx.font = "700 34px system-ui, sans-serif";
    ctx.fillText("INGREDIENTES", 174, 558);
    ctx.fillText("VEGETALES", 174, 598);

    roundRect(ctx, 174, 616, 210, 40, 20);
    ctx.fillStyle = GREEN;
    ctx.fill();
    ctx.fillStyle = WHITE;
    ctx.textAlign = "center";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText("100% vegetal", 279, 643);

    // Texto descriptivo derecho
    ctx.fillStyle = "rgba(221,216,202,0.82)";
    ctx.textAlign = "right";
    ctx.font = "500 23px system-ui, sans-serif";
    ctx.fillText("Alimento en polvo de origen", w - 72, 555);
    ctx.fillText("vegetal a base de marañón.", w - 72, 588);
    ctx.fillStyle = SAND;
    ctx.font = "600 23px system-ui, sans-serif";
    ctx.fillText("Variedad: Avena", w - 72, 628);

    // Línea sutil de precorte display + Sello circular
    ctx.strokeStyle = "rgba(105,146,58,0.4)";
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 735);
    ctx.lineTo(w - 64, 735);
    ctx.moveTo(64, 1020);
    ctx.lineTo(w - 64, 1020);
    ctx.stroke();
    ctx.setLineDash([]);

    drawCircularSeal(ctx, w / 2, 878, 120, SAND, GREEN_LIGHT);
    // Brillo UV sobre la hoja central del sello
    uvCtx.fillStyle = "#FFFFFF";
    uvCtx.beginPath();
    uvCtx.arc(w / 2, 878, 42, 0, Math.PI * 2);
    uvCtx.fill();

    // Pie de cara frontal
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(118, 1135, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = WHITE;
    ctx.textAlign = "center";
    ctx.font = "700 42px system-ui, sans-serif";
    ctx.fillText("✓", 118, 1150);

    ctx.textAlign = "right";
    ctx.fillStyle = SAND;
    ctx.font = "600 32px system-ui, sans-serif";
    ctx.fillText("Contenido Neto 210 g", w - 72, 1122);
    ctx.fillStyle = WHITE;
    ctx.font = "700 36px system-ui, sans-serif";
    ctx.fillText("7 sachets de 30 g c/u", w - 72, 1170);
  } else {
    // Caja x14 Horizontal: línea diagonal display + composición horizontal elegante
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72);
    ctx.lineTo(w, h * 0.14);
    ctx.stroke();

    // Banda verde superior izquierda
    roundRect(ctx, 64, 52, 620, 108, 22);
    ctx.fillStyle = GREEN;
    ctx.fill();
    roundRect(uvCtx, 64, 52, 620, 108, 22);
    uvCtx.fillStyle = "#FFFFFF";
    uvCtx.fill();

    ctx.fillStyle = WHITE;
    ctx.textAlign = "center";
    ctx.font = "700 27px system-ui, sans-serif";
    ctx.fillText("BATIDO NUTRICIONAL 100% VEGETAL", 374, 98);
    ctx.font = "500 23px system-ui, sans-serif";
    ctx.fillText("Alimentación Ayurveda", 374, 136);

    drawPhiMark(ctx, w - 120, 120, 130, GREEN_LIGHT);
    drawPhiMark(uvCtx, w - 120, 120, 130, "#FFFFFF");

    // Izquierda: Logo + 7 ingredientes
    drawWordmark(ctx, 64, 248, 560, SAND, GREEN_LIGHT);
    drawWordmark(uvCtx, 64, 248, 560, "#FFFFFF", "#FFFFFF");

    ctx.fillStyle = GREEN_LIGHT;
    ctx.textAlign = "left";
    ctx.font = "600 30px system-ui, sans-serif";
    ctx.fillText("Alimentación Milenaria", 104, 412);

    ctx.font = "800 132px system-ui, sans-serif";
    ctx.fillText("7", 72, 610);
    uvCtx.fillStyle = "#FFFFFF";
    uvCtx.font = "800 132px system-ui, sans-serif";
    uvCtx.fillText("7", 72, 610);

    ctx.fillStyle = SAND;
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.fillText("INGREDIENTES", 174, 550);
    ctx.fillText("VEGETALES", 174, 588);

    roundRect(ctx, 174, 606, 200, 38, 19);
    ctx.fillStyle = GREEN;
    ctx.fill();
    ctx.fillStyle = WHITE;
    ctx.textAlign = "center";
    ctx.font = "700 21px system-ui, sans-serif";
    ctx.fillText("100% vegetal", 274, 632);

    // Derecha: Claim + sello + contenido neto
    ctx.textAlign = "right";
    ctx.fillStyle = GREEN_LIGHT;
    ctx.font = "700 30px system-ui, sans-serif";
    ctx.fillText("NUTRICIÓN BASADA", w - 72, 340);
    ctx.fillText("EN PLANTAS PARA", w - 72, 378);
    ctx.fillStyle = WHITE;
    ctx.font = "800 50px system-ui, sans-serif";
    ctx.fillText("TODOS LOS DÍAS", w - 72, 442);

    ctx.fillStyle = "rgba(221,216,202,0.82)";
    ctx.font = "400 24px system-ui, sans-serif";
    ctx.fillText("Phi Hélix combina siete ingredientes de origen", w - 72, 505);
    ctx.fillText("vegetal en un solo alimento para disfrutar cada día.", w - 72, 538);

    drawCircularSeal(ctx, 154, 764, 78, SAND, GREEN_LIGHT);

    ctx.textAlign = "right";
    ctx.fillStyle = SAND;
    ctx.font = "600 34px system-ui, sans-serif";
    ctx.fillText("Contenido Neto 420 g", w - 72, 745);
    ctx.fillStyle = WHITE;
    ctx.font = "700 40px system-ui, sans-serif";
    ctx.fillText("14 sachets de 30 g c/u", w - 72, 798);
  }

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildRightFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 1024 : 780;
  const h = isX7 ? 1260 : 900;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  drawWordmark(ctx, 68, 92, w * 0.56, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, 68, 92, w * 0.56, "#FFFFFF", "#FFFFFF");

  ctx.fillStyle = GREEN_LIGHT;
  ctx.textAlign = "left";
  ctx.font = `600 ${isX7 ? 32 : 24}px system-ui, sans-serif`;
  ctx.fillText("Alimentación Milenaria", 104, isX7 ? 248 : 206);

  drawPhiMark(ctx, w - 118, 152, isX7 ? 142 : 108, GREEN_LIGHT);
  drawPhiMark(uvCtx, w - 118, 152, isX7 ? 142 : 108, "#FFFFFF");

  ctx.textAlign = "right";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = `700 ${isX7 ? 36 : 26}px system-ui, sans-serif`;
  ctx.fillText("NUTRICIÓN BASADA", w - 72, h * 0.44);
  ctx.fillText("EN PLANTAS PARA", w - 72, h * 0.44 + (isX7 ? 44 : 34));
  ctx.fillStyle = WHITE;
  ctx.font = `800 ${isX7 ? 56 : 40}px system-ui, sans-serif`;
  ctx.fillText("TODOS LOS DÍAS", w - 72, h * 0.44 + (isX7 ? 114 : 84));

  ctx.fillStyle = "rgba(221,216,202,0.82)";
  ctx.font = `400 ${isX7 ? 27 : 21}px system-ui, sans-serif`;
  ctx.fillText("Phi Hélix combina siete ingredientes", w - 72, h * 0.63);
  ctx.fillText("de origen vegetal en un solo alimento", w - 72, h * 0.63 + (isX7 ? 38 : 30));
  ctx.fillText("para disfrutar cada día.", w - 72, h * 0.63 + (isX7 ? 76 : 60));

  // URL pill + código de barras
  roundRect(ctx, 68, h - 146, 265, 52, 26);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 24px system-ui, sans-serif";
  ctx.fillText("www.phihelix.co", 200, h - 112);

  drawBarcode(ctx, w - 332, h - 196, 260, 128);

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildLeftFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 1024 : 780;
  const h = isX7 ? 1260 : 900;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  drawPhiMark(ctx, 118, 152, isX7 ? 142 : 108, GREEN_LIGHT);
  drawWordmark(ctx, w - w * 0.6 - 56, 92, w * 0.56, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, w - w * 0.6 - 56, 92, w * 0.56, "#FFFFFF", "#FFFFFF");

  ctx.textAlign = "right";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = `600 ${isX7 ? 32 : 24}px system-ui, sans-serif`;
  ctx.fillText("Alimentación Milenaria", w - 72, isX7 ? 248 : 206);

  // Características y Beneficios
  ctx.textAlign = "left";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = `700 ${isX7 ? 28 : 22}px system-ui, sans-serif`;
  ctx.fillText("CARACTERÍSTICAS Y BENEFICIOS", 72, h * 0.34);

  ctx.fillStyle = SAND;
  ctx.font = `400 ${isX7 ? 27 : 21}px system-ui, sans-serif`;
  const bullets = [
    "• Sin conservantes ni aditivos artificiales",
    "• Fácil de preparar en 30 segundos",
    "• Sin azúcares añadidos",
    "• 100% origen vegetal",
  ];
  bullets.forEach((b, i) => ctx.fillText(b, 72, h * 0.39 + i * (isX7 ? 42 : 32)));

  // Ingredientes
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = `700 ${isX7 ? 28 : 22}px system-ui, sans-serif`;
  ctx.fillText("INGREDIENTES", 72, h * 0.62);

  ctx.fillStyle = SAND;
  ctx.font = `500 ${isX7 ? 26 : 20}px system-ui, sans-serif`;
  ctx.fillText("Marañón, Avena, Cacao, Quinoa, Linaza,", 72, h * 0.665);
  ctx.fillText("Chía y Canela.", 72, h * 0.665 + (isX7 ? 38 : 29));
  ctx.fillStyle = "rgba(221,216,202,0.72)";
  ctx.font = `400 ${isX7 ? 22 : 17}px system-ui, sans-serif`;
  ctx.fillText("CONTIENE MARAÑÓN Y AVENA. Hecho en Colombia.", 72, h * 0.665 + (isX7 ? 84 : 64));

  // Pie de contacto + CO Colombia
  ctx.fillStyle = WHITE;
  ctx.font = `700 ${isX7 ? 28 : 22}px system-ui, sans-serif`;
  ctx.fillText("+57 311 511 4867", 72, h - 122);
  ctx.fillStyle = SAND;
  ctx.font = `500 ${isX7 ? 24 : 19}px system-ui, sans-serif`;
  ctx.fillText("@PhiHelix · Bogotá, Colombia", 72, h - 82);

  // Sello CO
  roundRect(ctx, w - 168, h - 154, 96, 84, 16);
  const coGrad = ctx.createLinearGradient(w - 168, h - 154, w - 72, h - 70);
  coGrad.addColorStop(0, "#F2C94C");
  coGrad.addColorStop(0.55, "#2F80ED");
  coGrad.addColorStop(1, "#EB5757");
  ctx.fillStyle = coGrad;
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.font = "800 40px system-ui, sans-serif";
  ctx.fillText("CO", w - 120, h - 99);

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildBackFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 900 : 1280;
  const h = isX7 ? 1260 : 900;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  // Columna izquierda: Modo de uso + logo
  const splitX = isX7 ? w * 0.37 : w * 0.4;
  drawPhiMark(ctx, 108, 128, 118, GREEN_LIGHT);
  drawWordmark(ctx, 52, 206, splitX - 80, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, 52, 206, splitX - 80, "#FFFFFF", "#FFFFFF");

  ctx.textAlign = "left";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = "700 26px system-ui, sans-serif";
  ctx.fillText("MODO DE USO", 56, 355);

  ctx.fillStyle = SAND;
  ctx.font = "400 23px system-ui, sans-serif";
  const usage = [
    "Mezcle un sobre (30 g)",
    "en 250 ml de agua o",
    "bebida vegetal y licúe",
    "o agite bien hasta",
    "obtener una preparación",
    "homogénea.",
  ];
  usage.forEach((line, i) => ctx.fillText(line, 56, 404 + i * 34));

  ctx.fillStyle = "rgba(221,216,202,0.72)";
  ctx.font = "500 20px system-ui, sans-serif";
  ctx.fillText("Bogotá, Colombia", 56, h - 148);

  roundRect(ctx, 56, h - 118, 228, 48, 24);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 22px system-ui, sans-serif";
  ctx.fillText("www.phihelix.co", 170, h - 86);

  // Columna derecha: Tabla oficial de Información Nutricional
  const tx = splitX + 18;
  const ty = 58;
  const tw = w - tx - 48;
  const th = h - 116;

  roundRect(ctx, tx, ty, tw, th, 16);
  ctx.fillStyle = "#DED9CB";
  ctx.fill();

  ctx.fillStyle = "#141413";
  ctx.textAlign = "left";
  ctx.font = "800 34px system-ui, sans-serif";
  ctx.fillText("Información nutricional", tx + 24, ty + 56);

  ctx.fillStyle = "#141413";
  ctx.fillRect(tx + 24, ty + 72, tw - 48, 7);

  ctx.font = "500 21px system-ui, sans-serif";
  ctx.fillStyle = "#2E2D29";
  ctx.fillText(`Tamaño de porción: 30 g preparado en 250 ml`, tx + 24, ty + 110);
  ctx.fillText(`Porciones por envase: ${isX7 ? "7" : "14"}`, tx + 24, ty + 140);

  // Encabezado verde tabla
  const headY = ty + 162;
  ctx.fillStyle = GREEN;
  ctx.fillRect(tx + 24, headY, tw - 48, 52);
  ctx.fillStyle = WHITE;
  ctx.font = "700 21px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("Por 100 ml", tx + tw - 170, headY + 34);
  ctx.fillText("Por porción", tx + tw - 36, headY + 34);

  const rowStart = headY + 52;
  const rowH = Math.floor((th - 250) / NUTRITION.length);
  NUTRITION.forEach((row, idx) => {
    const ry = rowStart + idx * rowH;
    ctx.strokeStyle = "rgba(20,20,19,0.2)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx + 24, ry + rowH);
    ctx.lineTo(tx + tw - 24, ry + rowH);
    ctx.stroke();

    ctx.fillStyle = "#141413";
    ctx.textAlign = "left";
    ctx.font = `${row.sub ? "400" : "700"} ${isX7 ? 22 : 21}px system-ui, sans-serif`;
    ctx.fillText(row.label, tx + (row.sub ? 44 : 26), ry + rowH * 0.66);

    ctx.textAlign = "right";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText(row.per100, tx + tw - 170, ry + rowH * 0.66);
    ctx.fillText(row.perServing, tx + tw - 36, ry + rowH * 0.66);
  });

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildTopFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 900 : 1280;
  const h = isX7 ? 1024 : 780;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  // Banda verde superior
  roundRect(ctx, 64, 52, w - 128, 128, 26);
  ctx.fillStyle = GREEN;
  ctx.fill();
  roundRect(uvCtx, 64, 52, w - 128, 128, 26);
  uvCtx.fillStyle = "#FFFFFF";
  uvCtx.fill();

  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 28px system-ui, sans-serif";
  ctx.fillText("BATIDO NUTRICIONAL 100% VEGETAL", w / 2, 108);
  ctx.font = "500 24px system-ui, sans-serif";
  ctx.fillText("Alimentación Ayurveda", w / 2, 150);

  // Logo central + brillo UV
  drawWordmark(ctx, w * 0.14, h * 0.34, w * 0.72, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, w * 0.14, h * 0.34, w * 0.72, "#FFFFFF", "#FFFFFF");

  drawCircularSeal(ctx, w * 0.25, h * 0.75, 100, SAND, GREEN_LIGHT);

  ctx.textAlign = "right";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = "800 112px system-ui, sans-serif";
  ctx.fillText("7", w - 265, h * 0.8);

  uvCtx.textAlign = "right";
  uvCtx.fillStyle = "#FFFFFF";
  uvCtx.font = "800 112px system-ui, sans-serif";
  uvCtx.fillText("7", w - 265, h * 0.8);
  uvCtx.textAlign = "left";

  ctx.fillStyle = SAND;
  ctx.textAlign = "left";
  ctx.font = "700 26px system-ui, sans-serif";
  ctx.fillText("INGREDIENTES", w - 252, h * 0.74);
  ctx.fillText("VEGETALES", w - 252, h * 0.78);

  roundRect(ctx, w - 252, h * 0.795, 162, 30, 15);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 17px system-ui, sans-serif";
  ctx.fillText("100% vegetal", w - 171, h * 0.795 + 21);

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildBottomFace(variant: BoxVariant, maxAnisotropy: number): FaceBundle {
  const isX7 = variant === "x7";
  const w = isX7 ? 512 : 640;
  const h = isX7 ? 512 : 420;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  drawPhiMark(ctx, w / 2, h * 0.38, 120, "rgba(105,146,58,0.65)");
  ctx.fillStyle = "rgba(221,216,202,0.55)";
  ctx.textAlign = "center";
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.fillText("PHI HÉLIX® · HECHO EN COLOMBIA", w / 2, h * 0.74);

  return finalizeBundle(c, uv, maxAnisotropy);
}

/**
 * Crea los 6 materiales físicos PBR (con brillo UV selectivo + relieve de cartón mate)
 * en el orden estándar de THREE.BoxGeometry: [+x right, -x left, +y top, -y bottom, +z front, -z back].
 */
export function createBoxMaterials(
  variant: BoxVariant,
  bumpMap: THREE.CanvasTexture,
  maxAnisotropy: number,
): THREE.MeshPhysicalMaterial[] {
  const faces = [
    buildRightFace(variant, maxAnisotropy),  // +x (derecha)
    buildLeftFace(variant, maxAnisotropy),   // -x (izquierda)
    buildTopFace(variant, maxAnisotropy),    // +y (tapa)
    buildBottomFace(variant, maxAnisotropy), // -y (base)
    buildFrontFace(variant, maxAnisotropy),  // +z (frente)
    buildBackFace(variant, maxAnisotropy),   // -z (nutrición / reverso)
  ];

  return faces.map(
    (f) =>
      new THREE.MeshPhysicalMaterial({
        map: f.map,
        roughness: 1.0,
        roughnessMap: f.roughnessMap,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.14,
        clearcoatMap: f.clearcoatMap,
        bumpMap,
        bumpScale: 0.008,
        envMapIntensity: 0.9,
      }),
  );
}

function buildSachetFront(maxAnisotropy: number): FaceBundle {
  const w = 720;
  const h = 1120;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  // Sello térmico metálico superior e inferior (efecto sachet laminado real)
  const drawCrimp = (y0: number, ch: number) => {
    const g = ctx.createLinearGradient(0, y0, w, y0);
    g.addColorStop(0, "#1d2219");
    g.addColorStop(0.5, "#2f3827");
    g.addColorStop(1, "#181d15");
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, w, ch);
    ctx.fillStyle = "rgba(255,255,255,0.09)";
    for (let x = 8; x < w; x += 12) {
      ctx.fillRect(x, y0 + 4, 4, ch - 8);
    }
  };
  drawCrimp(0, 44);
  drawCrimp(h - 44, 44);

  // Banda verde superior Pantone 576C + brillo UV
  const bg = ctx.createLinearGradient(0, 44, w, 186);
  bg.addColorStop(0, "#75A042");
  bg.addColorStop(1, "#577C2E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 44, w, 142);

  uvCtx.fillStyle = "#FFFFFF";
  uvCtx.fillRect(0, 44, w, 142);

  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 26px system-ui, sans-serif";
  ctx.fillText("BATIDO NUTRICIONAL 100% VEGETAL", w / 2, 106);
  ctx.font = "500 22px system-ui, sans-serif";
  ctx.fillStyle = "rgba(246,243,234,0.92)";
  ctx.fillText("Alimentación Ayurveda", w / 2, 148);

  // Isotipo Phi arriba del wordmark
  drawPhiMark(ctx, w / 2, 315, 165, GREEN_LIGHT);
  drawPhiMark(uvCtx, w / 2, 315, 165, "#FFFFFF");

  // Wordmark Phi Hélix®
  drawWordmark(ctx, w * 0.1, 428, w * 0.8, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, w * 0.1, 428, w * 0.8, "#FFFFFF", "#FFFFFF");

  // Línea sutil + Alimentación Milenaria
  ctx.fillStyle = GREEN_LIGHT;
  ctx.textAlign = "center";
  ctx.font = "600 23px system-ui, sans-serif";
  ctx.fillText("ALIMENTACIÓN MILENARIA", w / 2, 588);

  // Bloque 7 INGREDIENTES VEGETALES
  ctx.textAlign = "left";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = "800 132px system-ui, sans-serif";
  ctx.fillText("7", 118, 745);
  uvCtx.textAlign = "left";
  uvCtx.fillStyle = "#FFFFFF";
  uvCtx.font = "800 132px system-ui, sans-serif";
  uvCtx.fillText("7", 118, 745);

  ctx.fillStyle = SAND;
  ctx.font = "700 32px system-ui, sans-serif";
  ctx.fillText("INGREDIENTES", 214, 682);
  ctx.fillText("VEGETALES", 214, 720);

  roundRect(ctx, 214, 738, 198, 38, 19);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.textAlign = "center";
  ctx.font = "700 20px system-ui, sans-serif";
  ctx.fillText("100% vegetal", 313, 764);

  // Sello circular
  drawCircularSeal(ctx, w / 2, 895, 92, SAND, GREEN_LIGHT);

  // Contenido Neto 30 g
  ctx.fillStyle = WHITE;
  ctx.textAlign = "right";
  ctx.font = "700 30px system-ui, sans-serif";
  ctx.fillText("Cont. Neto 30 g", w - 48, h - 76);

  ctx.fillStyle = SAND;
  ctx.textAlign = "left";
  ctx.font = "500 22px system-ui, sans-serif";
  ctx.fillText("1 porción · 0 g azúcar añadida", 48, h - 76);

  return finalizeBundle(c, uv, maxAnisotropy);
}

function buildSachetBack(maxAnisotropy: number): FaceBundle {
  const w = 720;
  const h = 1120;
  const { c, ctx } = makeCanvas(w, h);
  const { c: uv, ctx: uvCtx } = makeCanvas(w, h);

  paintCardboardBase(ctx, w, h);
  uvCtx.fillStyle = "#000000";
  uvCtx.fillRect(0, 0, w, h);

  drawWordmark(ctx, w * 0.2, 80, w * 0.6, SAND, GREEN_LIGHT);
  drawWordmark(uvCtx, w * 0.2, 80, w * 0.6, "#FFFFFF", "#FFFFFF");

  // Tabla nutricional compacta en el respaldo del sachet
  roundRect(ctx, 76, 224, w - 152, 540, 16);
  ctx.fillStyle = "#DED9CB";
  ctx.fill();
  ctx.fillStyle = "#141413";
  ctx.textAlign = "left";
  ctx.font = "800 30px system-ui, sans-serif";
  ctx.fillText("Información nutricional", 104, 274);
  ctx.fillRect(104, 290, w - 208, 5);

  ctx.font = "500 20px system-ui, sans-serif";
  ctx.fillText("1 sobre (30 g) en 250 ml", 104, 326);

  NUTRITION.slice(0, 8).forEach((row, i) => {
    const ry = 376 + i * 46;
    ctx.strokeStyle = "rgba(20,20,19,0.18)";
    ctx.beginPath();
    ctx.moveTo(104, ry + 14);
    ctx.lineTo(w - 104, ry + 14);
    ctx.stroke();

    ctx.fillStyle = "#141413";
    ctx.textAlign = "left";
    ctx.font = `${row.sub ? "400" : "700"} 21px system-ui, sans-serif`;
    ctx.fillText(row.label, row.sub ? 124 : 104, ry);

    ctx.textAlign = "right";
    ctx.font = "700 22px system-ui, sans-serif";
    ctx.fillText(row.perServing, w - 104, ry);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = GREEN_LIGHT;
  ctx.font = "700 24px system-ui, sans-serif";
  ctx.fillText("MODO DE USO", w / 2, 838);
  ctx.fillStyle = SAND;
  ctx.font = "400 22px system-ui, sans-serif";
  ctx.fillText("Mezcla 1 sobre (30 g) en 250 ml de agua", w / 2, 878);
  ctx.fillText("o bebida vegetal. Agita bien y disfruta.", w / 2, 912);

  roundRect(ctx, w / 2 - 125, 962, 250, 48, 24);
  ctx.fillStyle = GREEN;
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.font = "700 22px system-ui, sans-serif";
  ctx.fillText("www.phihelix.co", w / 2, 994);

  return finalizeBundle(c, uv, maxAnisotropy);
}

/**
 * Materiales PBR para el sachet 3D de 30 g que emerge desde el interior de la caja.
 * Orden BoxGeometry: [+x, -x, +y, -y, +z front, -z back].
 */
export function createSachetMaterials(
  bumpMap: THREE.CanvasTexture,
  maxAnisotropy: number,
): THREE.MeshPhysicalMaterial[] {
  const front = buildSachetFront(maxAnisotropy);
  const back = buildSachetBack(maxAnisotropy);

  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0x161a14,
    roughness: 0.42,
    metalness: 0.25,
    clearcoat: 0.35,
  });

  const makeFace = (f: FaceBundle) =>
    new THREE.MeshPhysicalMaterial({
      map: f.map,
      roughness: 0.92,
      roughnessMap: f.roughnessMap,
      metalness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      clearcoatMap: f.clearcoatMap,
      bumpMap,
      bumpScale: 0.005,
      envMapIntensity: 1.05,
    });

  return [edgeMat, edgeMat, edgeMat, edgeMat, makeFace(front), makeFace(back)];
}
