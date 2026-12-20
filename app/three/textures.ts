import * as THREE from "three";

/* Canvas-generated textures: zero network requests, no binary assets. */

let glowTexture: THREE.Texture | null = null;

export function getGlowTexture(): THREE.Texture {
  if (glowTexture) return glowTexture;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.22, "rgba(255,255,255,0.55)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.16)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  glowTexture = texture;
  return texture;
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mix(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

type BandOptions = {
  base: string;
  light: string;
  dark: string;
  stripes?: number;
  seed?: number;
  storm?: boolean;
};

/** Procedural banded planet surface (equirectangular). */
export function makeBandsTexture({ base, light, dark, stripes = 11, seed = 7, storm = false }: BandOptions): THREE.Texture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const rand = mulberry32(seed);
  const rgbBase = hexToRgb(base);
  const rgbLight = hexToRgb(light);
  const rgbDark = hexToRgb(dark);

  // Wavy latitude bands
  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    const wave = Math.sin(v * stripes * Math.PI) * 0.5 + Math.sin(v * stripes * 2.7 * Math.PI + seed) * 0.28 + Math.sin(v * 5.3 + seed) * 0.18;
    const t = Math.max(0, Math.min(1, wave * 0.5 + 0.5));
    const pole = Math.abs(v - 0.5) * 2; // 0 equator → 1 poles
    const poleFade = Math.max(0, pole - 0.62) / 0.38;
    let color = t < 0.5 ? mix(rgbDark, rgbBase, t * 2) : mix(rgbBase, rgbLight, (t - 0.5) * 2);
    color = mix(color, mix(rgbBase, rgbDark, 0.45), poleFade * 0.75);
    ctx.fillStyle = `rgb(${color[0] | 0},${color[1] | 0},${color[2] | 0})`;
    ctx.fillRect(0, y, width, 1);
  }

  // Subtle turbulence blobs
  ctx.globalAlpha = 0.1;
  for (let i = 0; i < 70; i += 1) {
    const x = rand() * width;
    const y = rand() * height;
    const rx = 18 + rand() * 60;
    const ry = 2 + rand() * 6;
    ctx.fillStyle = rand() > 0.5 ? light : dark;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (storm) {
    const sx = width * 0.62;
    const sy = height * 0.6;
    const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, 34);
    grad.addColorStop(0, light);
    grad.addColorStop(0.55, base);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1, 0.45);
    ctx.translate(-sx, -sy);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx, sy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/** Radial ring texture with gaps, for gas-giant rings. */
export function makeRingTexture(colors: [string, string, string]): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = 8;
  const ctx = canvas.getContext("2d")!;
  const [a, b, c] = colors;
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(0.08, a);
  grad.addColorStop(0.22, "rgba(0,0,0,0)");
  grad.addColorStop(0.3, b);
  grad.addColorStop(0.52, c);
  grad.addColorStop(0.6, "rgba(0,0,0,0)");
  grad.addColorStop(0.68, b);
  grad.addColorStop(0.9, a);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, 8);
  // tiny gaps
  ctx.globalCompositeOperation = "destination-out";
  for (const x of [96, 142, 188, 205]) {
    ctx.fillStyle = "rgba(0,0,0,0.75)";
    ctx.fillRect(x, 0, 2, 8);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
