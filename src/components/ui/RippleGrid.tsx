import { useEffect, useRef } from "react";

interface RippleGridProps {
  color?: string;
  cellSize?: number;
  lineWidth?: number;
  rippleStrength?: number;
  rippleSpeed?: number;
  rippleSize?: number;
  rippleInterval?: number;
  fade?: number;
  opacity?: number;
  className?: string;
}

interface RippleWave {
  x: number;
  y: number;
  bornAt: number;
  strength: number;
}

function parseHex(hex: string) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function smootherstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Interactive Ripple Grid background inspired by React Bits (reactbits.dev/backgrounds/ripple-grid):
 * - Crisp grid mesh that bends like water as radial Gaussian ripple waves propagate outward
 * - Auto-ripples from center, localized hover wake ripples, cursor proximity glow, and click ripples
 * - Edge vignette fade, IntersectionObserver offscreen pause, and prefers-reduced-motion fallback
 */
export function RippleGrid({
  color = "#7C5C49",
  cellSize = 46,
  lineWidth = 1,
  rippleStrength = 1,
  rippleSpeed = 0.9,
  rippleSize = 1,
  rippleInterval = 2.8,
  fade = 0.48,
  opacity = 0.72,
  className = "",
}: RippleGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rgb = parseHex(color);
    const waveLength = cellSize * 2.4 * rippleSize;
    const waveSpeed = 240 * rippleSpeed;
    const maxAge = 9 / Math.max(0.2, rippleSpeed);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let inView = true;

    const ripples: RippleWave[] = [];
    const pointer = {
      x: 0,
      y: 0,
      lastX: 0,
      lastY: 0,
      inside: false,
      glow: 0,
      travel: 0,
      hasLast: false,
    };

    const spawnRipple = (x: number, y: number, strength: number, nowSec: number) => {
      ripples.push({ x, y, bornAt: nowSec, strength });
      if (ripples.length > 10) ripples.shift();
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const startTimeSec = performance.now() / 1000;
    let nextAutoAt = startTimeSec + 0.4;
    if (!reduceMotion) {
      spawnRipple(width * 0.5, height * 0.5, 1.05, startTimeSec);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
      pointer.inside = inside;
      if (!inside) {
        pointer.hasLast = false;
        return;
      }
      pointer.x = lx;
      pointer.y = ly;
      if (pointer.hasLast) {
        const dist = Math.hypot(lx - pointer.lastX, ly - pointer.lastY);
        if (dist < cellSize * 6) {
          pointer.travel += dist;
          if (pointer.travel >= cellSize * 1.6) {
            pointer.travel = 0;
            spawnRipple(lx, ly, 0.38, performance.now() / 1000);
          }
        }
      }
      pointer.lastX = lx;
      pointer.lastY = ly;
      pointer.hasLast = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height) {
        spawnRipple(lx, ly, 1.15, performance.now() / 1000);
      }
    };

    const onDocLeave = () => {
      pointer.inside = false;
      pointer.hasLast = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(startTimeSec, 0);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onDocLeave, { passive: true });

    const deformPoint = (gx: number, gy: number, nowSec: number) => {
      let pushX = 0;
      let pushY = 0;
      let lift = 0;

      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        const age = nowSec - rp.bornAt;
        if (age < 0 || age > maxAge) continue;
        const decayed = rp.strength * Math.exp(-age * 0.55);
        const dx = gx - rp.x;
        const dy = gy - rp.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.001) continue;

        const phase = (dist - age * waveSpeed) / waveLength;
        if (Math.abs(phase) > 2.2) continue;

        const packet = Math.exp(-phase * phase * 1.8);
        const spread = 1 / (1 + dist / (waveLength * 5));
        const calm = smootherstep(0, waveLength * 0.9, dist);
        const wave = Math.sin(phase * Math.PI * 2) * packet * spread * calm * decayed;

        pushX += (dx / dist) * wave;
        pushY += (dy / dist) * wave;
        lift += wave;
      }

      const warpScale = rippleStrength * cellSize * 0.24;
      const px = gx + pushX * warpScale;
      const py = gy + pushY * warpScale;

      let near = 0;
      if (pointer.glow > 0.01) {
        const pdx = (px - pointer.x) / (cellSize * 3.2);
        const pdy = (py - pointer.y) / (cellSize * 3.2);
        near = pointer.glow * Math.exp(-(pdx * pdx + pdy * pdy));
      }

      const uvx = px / width;
      const uvy = py / height;
      const edgeBand = Math.max(0.05, fade * 0.42);
      const mask =
        smootherstep(0, edgeBand, uvx) *
        smootherstep(0, edgeBand, 1 - uvx) *
        smootherstep(0, edgeBand, uvy) *
        smootherstep(0, edgeBand, 1 - uvy);

      const shine = Math.max(1 + lift * 2.4 * rippleStrength, 0.35) * (1 + near * 1.35);

      return { px, py, alpha: Math.min(0.65, 0.21 * shine * mask * opacity) };
    };

    const render = (nowSec: number, dt: number) => {
      if (!reduceMotion && dt > 0) {
        if (nowSec >= nextAutoAt) {
          spawnRipple(width * 0.5, height * 0.5, 0.95, nowSec);
          nextAutoAt = nowSec + rippleInterval;
        }
        // Prune expired ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          if (nowSec - ripples[i].bornAt > maxAge) ripples.splice(i, 1);
        }
        const rate = pointer.inside ? 6 : 2.5;
        const target = pointer.inside ? 1 : 0;
        pointer.glow += (target - pointer.glow) * Math.min(1, dt * rate);
      }

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / cellSize) + 2;
      const rows = Math.ceil(height / cellSize) + 2;
      const offsetX = (width - (cols - 1) * cellSize) * 0.5;
      const offsetY = (height - (rows - 1) * cellSize) * 0.5;

      // Precompute deformed grid nodes
      const pts: Array<Array<{ px: number; py: number; alpha: number }>> = [];
      for (let r = 0; r < rows; r++) {
        const rowArr: Array<{ px: number; py: number; alpha: number }> = [];
        const gy = offsetY + r * cellSize;
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * cellSize;
          rowArr.push(reduceMotion ? {
            px: gx,
            py: gy,
            alpha:
              0.18 *
              opacity *
              smootherstep(0, fade * 0.42, gx / width) *
              smootherstep(0, fade * 0.42, 1 - gx / width) *
              smootherstep(0, fade * 0.42, gy / height) *
              smootherstep(0, fade * 0.42, 1 - gy / height),
          } : deformPoint(gx, gy, nowSec));
        }
        pts.push(rowArr);
      }

      ctx.lineWidth = lineWidth;

      // Draw horizontal grid segments
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const a = pts[r][c];
          const b = pts[r][c + 1];
          const segAlpha = (a.alpha + b.alpha) * 0.5;
          if (segAlpha < 0.015) continue;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${segAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Draw vertical grid segments
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows - 1; r++) {
          const a = pts[r][c];
          const b = pts[r + 1][c];
          const segAlpha = (a.alpha + b.alpha) * 0.5;
          if (segAlpha < 0.015) continue;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${segAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Subtle glowing intersection highlights along active crests
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = pts[r][c];
          if (p.alpha < 0.24) continue;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.min(0.75, p.alpha * 1.4).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (reduceMotion) {
      render(startTimeSec, 0);
    }

    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (!inView || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      render(now / 1000, dt);
    };

    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onDocLeave);
    };
  }, [color, cellSize, lineWidth, rippleStrength, rippleSpeed, rippleSize, rippleInterval, fade, opacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
