export type GlassMode = "panel" | "pill";

export interface GlassMapOptions {
  width: number;
  height: number;
  radius: number;
  depth?: number;
  dpr?: number;
  mode?: GlassMode;
}

const MAX_CACHE_ENTRIES = 48;
const mapCache = new Map<string, string>();

/**
 * Generates an Aave-style SVG feDisplacementMap data URL using quadrant symmetry.
 * Red channel encodes X displacement; Green channel encodes Y displacement.
 */
export function generateGlassMap({
  width,
  height,
  radius,
  depth = 0.7,
  dpr = 1,
  mode = "panel",
}: GlassMapOptions): string | null {
  if (typeof document === "undefined") return null;

  const scaleFactor = Math.min(Math.max(dpr, 1), 2);
  const w = Math.round(width * scaleFactor);
  const h = Math.round(height * scaleFactor);
  if (w < 4 || h < 4) return null;

  const clampedRadius = Math.min(Math.round(radius * scaleFactor), Math.floor(Math.min(w, h) / 2));
  const clampedDepth = Math.min(Math.max(depth, 0.1), 1);
  const key = `${w}:${h}:${clampedRadius}:${clampedDepth.toFixed(2)}:${mode}`;

  const cached = mapCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const imgData = ctx.createImageData(w, h);
  const data = imgData.data;

  const halfW = Math.ceil(w / 2);
  const halfH = Math.ceil(h / 2);
  const bevel = Math.max(
    6 * scaleFactor,
    Math.min(mode === "pill" ? Math.min(w, h) * 0.42 : 22 * scaleFactor, Math.min(w, h) * 0.35),
  );
  const innerW = Math.max(0, w / 2 - clampedRadius);
  const innerH = Math.max(0, h / 2 - clampedRadius);
  const strength = 127 * clampedDepth;

  // Compute top-left quadrant and mirror across X and Y axes for performance.
  for (let y = 0; y < halfH; y++) {
    const cy = h / 2 - (y + 0.5);
    const dyCorner = Math.max(0, cy - innerH);

    for (let x = 0; x < halfW; x++) {
      const cx = w / 2 - (x + 0.5);
      const dxCorner = Math.max(0, cx - innerW);

      let distFromEdge: number;
      let nx = 0;
      let ny = 0;

      if (dxCorner > 0 && dyCorner > 0) {
        const cornerDist = Math.hypot(dxCorner, dyCorner);
        distFromEdge = clampedRadius - cornerDist;
        if (cornerDist > 0.0001) {
          nx = -dxCorner / cornerDist;
          ny = -dyCorner / cornerDist;
        }
      } else {
        const distTopBottom = h / 2 - cy;
        const distLeftRight = w / 2 - cx;
        if (distTopBottom < distLeftRight) {
          distFromEdge = distTopBottom;
          ny = -1;
        } else {
          distFromEdge = distLeftRight;
          nx = -1;
        }
      }

      let mag = 0;
      if (distFromEdge >= 0 && distFromEdge < bevel) {
        const t = 1 - distFromEdge / bevel;
        // Smooth cubic falloff from outer rim inward.
        mag = t * t * (3 - 2 * t);
      }

      const dispX = mag * nx * strength;
      const dispY = mag * ny * strength;

      const mirrorX = w - 1 - x;
      const mirrorY = h - 1 - y;

      const coords: Array<[number, number, number, number]> = [
        [x, y, 1, 1],
        [mirrorX, y, -1, 1],
        [x, mirrorY, 1, -1],
        [mirrorX, mirrorY, -1, -1],
      ];

      for (let i = 0; i < coords.length; i++) {
        const [px, py, sx, sy] = coords[i];
        const idx = (py * w + px) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + dispX * sx)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dispY * sy)));
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const dataUrl = canvas.toDataURL("image/png");

  if (mapCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = mapCache.keys().next().value;
    if (oldestKey) mapCache.delete(oldestKey);
  }
  mapCache.set(key, dataUrl);
  return dataUrl;
}

export function canUseSvgDisplacement(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  if (typeof SVGElement === "undefined" || !document.createElementNS) return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  if (typeof CSS !== "undefined" && CSS.supports?.("filter", "url(#x)") === false) return false;
  return true;
}
