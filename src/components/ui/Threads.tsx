import { useEffect, useRef } from "react";

interface ThreadsProps {
  color?: string;
  accentColor?: string;
  lineCount?: number;
  thickness?: number;
  amplitude?: number;
  distance?: number;
  waves?: number;
  speed?: number;
  split?: number;
  fray?: number;
  angle?: number;
  taper?: number;
  parting?: number;
  opacity?: number;
  enableMouseInteraction?: boolean;
  className?: string;
}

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

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function fract(x: number): number {
  return x - Math.floor(x);
}

// Self-contained 2D gradient noise matching React Bits Threads wave formula
function hash2(ix: number, iy: number): [number, number] {
  const h1 = fract(Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123);
  const h2 = fract(Math.sin(ix * 269.5 + iy * 183.3) * 43758.5453123);
  const a = h1 * Math.PI * 2;
  return [Math.cos(a) * (0.7 + h2 * 0.3), Math.sin(a) * (0.7 + h2 * 0.3)];
}

function perlin2D(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;

  // Quintic fade curve
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
  const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);

  const [g00x, g00y] = hash2(xi, yi);
  const [g10x, g10y] = hash2(xi + 1, yi);
  const [g01x, g01y] = hash2(xi, yi + 1);
  const [g11x, g11y] = hash2(xi + 1, yi + 1);

  const n00 = g00x * xf + g00y * yf;
  const n10 = g10x * (xf - 1) + g10y * yf;
  const n01 = g01x * xf + g01y * (yf - 1);
  const n11 = g11x * (xf - 1) + g11y * (yf - 1);

  const nx0 = n00 + u * (n10 - n00);
  const nx1 = n01 + u * (n11 - n01);
  return (nx0 + v * (nx1 - nx0)) * 1.41421356;
}

export function Threads({
  color = "#6E5241",
  accentColor = "#C99A70",
  lineCount = 56,
  thickness = 1.35,
  amplitude = 1.55,
  distance = 0.44,
  waves = 1.05,
  speed = 0.55,
  split = 0.04,
  fray = 0.48,
  angle = 20,
  taper = 0.82,
  parting = 0.35,
  opacity = 0.52,
  enableMouseInteraction = true,
  className = "",
}: ThreadsProps) {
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
    const rad = (angle * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);

    let width = 1;
    let height = 1;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const mouse = {
      targetX: 0.5,
      targetY: 0.5,
      x: 0.5,
      y: 0.5,
      presence: 0,
      inside: false,
    };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (dt: number) => {
      const ease = 1 - Math.exp(-dt * 3.2);
      mouse.x += (mouse.targetX - mouse.x) * ease;
      mouse.y += (mouse.targetY - mouse.y) * ease;
      mouse.presence += ((mouse.inside ? 1 : 0) - mouse.presence) * ease;

      ctx.clearRect(0, 0, width, height);
      ctx.save();

      // Rotate canvas frame around center like React Bits Threads
      const cx = width * 0.5;
      const cy = height * 0.5;
      ctx.translate(cx, cy);
      ctx.rotate(-rad);

      const frameW = Math.abs(width * cosA) + Math.abs(height * sinA) + 80;
      const frameH = Math.abs(width * sinA) + Math.abs(height * cosA) + 40;
      const startX = -frameW * 0.5;
      const startY = -frameH * 0.5;

      // Mouse position in rotated frame for parting effect
      const mxWorld = mouse.x * width - cx;
      const myWorld = mouse.y * height - cy;
      const mxLocal = mxWorld * cosA - myWorld * sinA;
      const myLocal = mxWorld * sinA + myWorld * cosA;
      const reach = Math.min(width, height) * 0.18;

      const count = Math.max(8, Math.min(120, lineCount));
      const segments = Math.max(56, Math.min(130, Math.round(frameW / 14)));
      const timeScaled = elapsed / 10 + (mouse.x - 0.5) * 0.45;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < count; i++) {
        const perc = i / count;
        const splitPoint = split + perc * fray;
        const alphaTaper = 1 - smoothstep(0, 1, Math.pow(perc, 0.34)) * taper;
        const lineAlpha = Math.max(0.05, alphaTaper * opacity);
        const lw = Math.max(0.55, thickness * (1.25 - perc * 0.72));

        const r = Math.round(r1 + (r2 - r1) * perc);
        const g = Math.round(g1 + (g2 - g1) * perc);
        const b = Math.round(b1 + (b2 - b1) * perc);

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha.toFixed(3)})`;
        ctx.lineWidth = lw;
        ctx.beginPath();

        for (let s = 0; s <= segments; s++) {
          const xNorm = s / segments;
          const ampEnv = smoothstep(splitPoint, Math.max(0.7, splitPoint + 0.2), xNorm);
          const finalAmp = ampEnv * 0.46 * amplitude * (1 + (mouse.y - 0.5) * 0.22);

          const n1 = perlin2D(timeScaled * 2.5, (xNorm * waves + perc) * 2.5);
          const n2 = perlin2D(timeScaled * 3.5, (xNorm * waves + timeScaled) * 3.5) / 1.5;
          const xnoise = n1 + (n2 - n1) * (xNorm * 0.3);

          let yNorm = 0.5 + (perc - 0.5) * distance + (xnoise * 0.5) * finalAmp;
          const px = startX + xNorm * frameW;
          let py = startY + yNorm * frameH;

          // Gentle Gaussian cursor parting in rotated local space
          if (enableMouseInteraction && parting > 0 && mouse.presence > 0.01) {
            const dx = px - mxLocal;
            const dy = py - myLocal;
            const d2 = dx * dx + dy * dy;
            const gauss = Math.exp(-d2 / (reach * reach));
            const sign = dy >= 0 ? 1 : -1;
            py += sign * gauss * parting * mouse.presence * 56;
          }

          if (s === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }

      ctx.restore();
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
      if (!enableMouseInteraction) return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      if (nx < 0 || ny < 0 || nx > 1 || ny > 1) {
        mouse.inside = false;
        mouse.targetX = 0.5;
        mouse.targetY = 0.5;
        return;
      }
      mouse.inside = true;
      mouse.targetX = nx;
      mouse.targetY = 1 - ny;
    };

    const handlePointerLeave = () => {
      mouse.inside = false;
      mouse.targetX = 0.5;
      mouse.targetY = 0.5;
    };

    syncSize();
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

    if (enableMouseInteraction) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      container.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      if (enableMouseInteraction) {
        window.removeEventListener("pointermove", handlePointerMove);
        container.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [
    color,
    accentColor,
    lineCount,
    thickness,
    amplitude,
    distance,
    waves,
    speed,
    split,
    fray,
    angle,
    taper,
    parting,
    opacity,
    enableMouseInteraction,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
