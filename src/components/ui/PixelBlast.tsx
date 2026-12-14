import { useEffect, useRef } from "react";

interface PixelBlastProps {
  color?: string;
  accentColor?: string;
  pixelSize?: number;
  patternScale?: number;
  patternDensity?: number;
  speed?: number;
  twinkle?: number;
  edgeFade?: number;
  opacity?: number;
  enableRipples?: boolean;
  className?: string;
}

interface BlastRipple {
  x: number;
  y: number;
  born: number;
}

// 8x8 Bayer ordered dithering matrix matching React Bits PixelBlast
const BAYER_8X8: number[] = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hash3(x: number, y: number, z: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function vnoise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;

  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
  const w = zf * zf * zf * (zf * (zf * 6 - 15) + 10);

  const n000 = hash3(xi, yi, zi);
  const n100 = hash3(xi + 1, yi, zi);
  const n010 = hash3(xi, yi + 1, zi);
  const n110 = hash3(xi + 1, yi + 1, zi);
  const n001 = hash3(xi, yi, zi + 1);
  const n101 = hash3(xi + 1, yi, zi + 1);
  const n011 = hash3(xi, yi + 1, zi + 1);
  const n111 = hash3(xi + 1, yi + 1, zi + 1);

  const nx00 = n000 + u * (n100 - n000);
  const nx10 = n010 + u * (n110 - n010);
  const nx01 = n001 + u * (n101 - n001);
  const nx11 = n011 + u * (n111 - n011);

  const nxy0 = nx00 + v * (nx10 - nx00);
  const nxy1 = nx01 + v * (nx11 - nx01);

  return nxy0 + w * (nxy1 - nxy0);
}

function fbm(x: number, y: number, t: number): number {
  let value = 0;
  let amp = 0.52;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    value += amp * vnoise3(x * freq, y * freq, t * (0.8 + i * 0.25));
    freq *= 1.85;
    amp *= 0.5;
  }
  return value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function PixelBlast({
  color = "#B78F6E",
  accentColor = "#5E4335",
  pixelSize = 6,
  patternScale = 3.2,
  patternDensity = 0.64,
  speed = 0.48,
  twinkle = 0.3,
  edgeFade = 0.24,
  opacity = 0.42,
  enableRipples = true,
  className = "",
}: PixelBlastProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const [r1, g1, b1] = hexToRgb(color);
    const [r2, g2, b2] = hexToRgb(accentColor);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 1;
    let height = 1;
    let cols = 1;
    let rows = 1;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const pointer = {
      inside: false,
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      presence: 0,
    };

    const ripples: BlastRipple[] = [];
    const cellStep = Math.max(4, Math.round(pixelSize));

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cellStep);
      rows = Math.ceil(height / cellStep);
    };

    const drawFrame = (dt: number) => {
      const ease = 1 - Math.exp(-dt * 9);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.presence += ((pointer.inside ? 1 : 0) - pointer.presence) * (1 - Math.exp(-dt * 5));

      // Prune expired blast ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (elapsed - ripples[i].born > 3.2) {
          ripples.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      const aspect = width / Math.max(1, height);
      const driftX = elapsed * 0.14;
      const driftY = elapsed * 0.08;
      const timeZ = elapsed * 0.24;

      const dotPad = Math.max(1, Math.round(cellStep * 0.18));
      const drawSize = Math.max(2, cellStep - dotPad);

      for (let row = 0; row < rows; row++) {
        const ny = (row + 0.5) / Math.max(1, rows);
        const fadeY =
          edgeFade > 0
            ? smoothstep(0, edgeFade, ny) * smoothstep(0, edgeFade, 1 - ny)
            : 1;
        if (fadeY < 0.02) continue;

        for (let col = 0; col < cols; col++) {
          const nx = (col + 0.5) / Math.max(1, cols);
          const fadeX =
            edgeFade > 0
              ? smoothstep(0, edgeFade * 0.85, nx) *
                smoothstep(0, edgeFade * 0.85, 1 - nx)
              : 1;
          const edgeMask = fadeX * fadeY;
          if (edgeMask < 0.02) continue;

          // FBM drifting cloud feed
          const ux = nx * aspect * patternScale + driftX;
          const uy = ny * patternScale + driftY;
          let feed = fbm(ux, uy, timeZ) * 1.15 - (1 - patternDensity) * 0.72;
          let hot = 0;

          // Hover reveal brush
          if (pointer.presence > 0.01) {
            const dx = (nx - pointer.x) * aspect;
            const dy = ny - pointer.y;
            const d2 = dx * dx + dy * dy;
            const brush = Math.exp(-d2 / 0.032) * pointer.presence;
            feed += brush * 0.52;
            hot = Math.max(hot, brush * 0.85);
          }

          // Click blast ripple waves
          if (enableRipples && ripples.length > 0) {
            for (let k = 0; k < ripples.length; k++) {
              const rp = ripples[k];
              const age = elapsed - rp.born;
              const dx = (nx - rp.x) * aspect;
              const dy = ny - rp.y;
              const dist = Math.hypot(dx, dy);
              const waveR = age * 0.52;
              const ring = Math.exp(-Math.pow((dist - waveR) / 0.075, 2));
              const atten = Math.exp(-age * 1.15) * Math.exp(-dist * 1.8);
              const blast = ring * atten;
              feed = Math.max(feed, blast * 1.15);
              hot = Math.max(hot, blast * 1.1);
            }
          }

          // Ordered 8x8 Bayer threshold dithering
          const bayer = BAYER_8X8[((row & 7) << 3) | (col & 7)];
          const margin = feed - bayer;
          if (margin <= 0) continue;

          // Twinkle shimmer modulation
          const seed = hash3(col * 0.73, row * 1.17, 3.1);
          const wave = Math.sin(elapsed * 2.4 + seed * Math.PI * 2);
          const tw = 1 - twinkle * 0.5 * wave * wave;

          // Light-mode Warm Coffee shading: dense cores darken smoothly toward roasted espresso
          const tone = Math.min(1, Math.max(smoothstep(0.05, 0.55, margin) * 0.8, hot));
          const r = Math.round(r1 + (r2 - r1) * tone);
          const g = Math.round(g1 + (g2 - g1) * tone);
          const b = Math.round(b1 + (b2 - b1) * tone);

          const cellAlpha = Math.min(
            0.85,
            smoothstep(0, 0.24, margin) * edgeMask * tw * (opacity + hot * 0.35),
          );
          if (cellAlpha < 0.015) continue;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${cellAlpha.toFixed(3)})`;
          ctx.fillRect(col * cellStep, row * cellStep, drawSize, drawSize);
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!reducedMotion) {
        elapsed += dt * speed;
      }
      drawFrame(dt);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId) return;
      lastTime = performance.now();
      if (reducedMotion) {
        drawFrame(0.016);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      if (nx < 0 || ny < 0 || nx > 1 || ny > 1) {
        pointer.inside = false;
        return;
      }
      pointer.inside = true;
      pointer.tx = nx;
      pointer.ty = ny;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!enableRipples || reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      if (nx < 0 || ny < 0 || nx > 1 || ny > 1) return;
      ripples.push({ x: nx, y: ny, born: elapsed });
      if (ripples.length > 6) ripples.shift();
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
    };

    syncSize();
    // Initial gentle center blast on mount matching React Bits PixelBlast intro
    if (!reducedMotion && enableRipples) {
      ripples.push({ x: 0.5, y: 0.4, born: 0 });
    }
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reducedMotion) drawFrame(0.016);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = !!entry?.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [
    color,
    accentColor,
    pixelSize,
    patternScale,
    patternDensity,
    speed,
    twinkle,
    edgeFade,
    opacity,
    enableRipples,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
