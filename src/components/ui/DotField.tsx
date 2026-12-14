import { useEffect, useRef } from "react";

interface DotFieldProps {
  dotRadius?: number;
  dotSpacing?: number;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
  cursorRadius?: number;
  bulgeStrength?: number;
  twist?: number;
  glowRadius?: number;
  glowIntensity?: number;
  baseOpacity?: number;
  waveAmplitude?: number;
  className?: string;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

function parseHex(hex: string): RGB {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Interactive Dot Field background inspired by React Bits (reactbits.dev/backgrounds/dot-field):
 * - Centered gradient dot lattice with critically damped 2nd-order spring cursor lens (omega = 18 rad/s)
 * - Radial bulge magnification + subtle swirl inside cursorRadius with (1 - x^2)^3 kernel
 * - Hold-to-zoom amplification, warm glow halo, gentle ambient wave, IntersectionObserver & reduced-motion support
 */
export function DotField({
  dotRadius = 1.6,
  dotSpacing = 19,
  gradientFrom = "#C99A73",
  gradientTo = "#F1C4AE",
  glowColor = "#FFF6EB",
  cursorRadius = 220,
  bulgeStrength = 0.58,
  twist = 0.18,
  glowRadius = 175,
  glowIntensity = 0.85,
  baseOpacity = 0.42,
  waveAmplitude = 2.0,
  className = "",
}: DotFieldProps) {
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

    const fromRGB = parseHex(gradientFrom);
    const toRGB = parseHex(gradientTo);
    const glowRGB = parseHex(glowColor);

    const step = Math.max(8, dotRadius * 2 + dotSpacing);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let inView = true;

    interface DotPoint {
      x: number;
      y: number;
      gradT: number;
      phase: number;
    }

    let dots: DotPoint[] = [];

    const rebuildGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const margin = step * 2;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const cols = Math.ceil((width * 0.5 + margin) / step);
      const rows = Math.ceil((height * 0.5 + margin) / step);
      const diag = Math.max(1, width + height);

      const next: DotPoint[] = [];
      for (let r = -rows; r <= rows; r++) {
        const y = cy + r * step;
        for (let c = -cols; c <= cols; c++) {
          const x = cx + c * step;
          const gradT = Math.max(0, Math.min(1, (x + y) / diag));
          next.push({ x, y, gradT, phase: (c * 0.37 + r * 0.29) });
        }
      }
      dots = next;
    };

    const pointer = {
      x: 0,
      y: 0,
      inside: false,
      down: false,
      initialized: false,
    };

    const lens = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      presence: 0,
      zoom: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
      pointer.inside = inside;
      if (inside) {
        pointer.x = lx;
        pointer.y = ly;
        if (!pointer.initialized) {
          lens.x = lx;
          lens.y = ly;
          lens.vx = 0;
          lens.vy = 0;
          pointer.initialized = true;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      onPointerMove(e);
      if (pointer.inside) pointer.down = true;
    };

    const onPointerUp = () => {
      pointer.down = false;
    };

    const onDocLeave = () => {
      pointer.inside = false;
      pointer.down = false;
    };

    rebuildGrid();

    const resizeObserver = new ResizeObserver(() => {
      rebuildGrid();
      if (reduceMotion) renderFrame(0, 0);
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
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onDocLeave, { passive: true });

    const renderFrame = (timeSec: number, dt: number) => {
      // Critically damped 2nd-order spring lens follow (omega = 18 rad/s)
      if (!reduceMotion && dt > 0) {
        const omega = 18;
        const f = 1 + omega * dt;
        const inv = 1 / (f * f);
        const dx = lens.x - pointer.x;
        const dy = lens.y - pointer.y;
        lens.vx = (lens.vx - omega * omega * dt * dx) * inv;
        lens.vy = (lens.vy - omega * omega * dt * dy) * inv;
        lens.x = pointer.x + (dx + lens.vx * dt) * (1 / f);
        lens.y = pointer.y + (dy + lens.vy * dt) * (1 / f);

        const targetPresence = pointer.inside ? 1 : 0;
        const tauP = pointer.inside ? 0.18 : 0.4;
        lens.presence += (targetPresence - lens.presence) * (1 - Math.exp(-dt / tauP));

        const targetZoom = pointer.inside && pointer.down ? 1 : 0;
        lens.zoom += (targetZoom - lens.zoom) * (1 - Math.exp(-dt / 0.14));
      }

      ctx.clearRect(0, 0, width, height);

      const presence = smoothstep(0, 1, lens.presence);
      const effCursorRadius = cursorRadius * (1 + 0.12 * lens.zoom);
      const effBulge = bulgeStrength * (1 + 0.6 * lens.zoom);
      const effTwist = twist * (1 + 0.6 * lens.zoom);
      const effGlowRadius = glowRadius * (1 + 0.1 * lens.zoom);
      const effGlowIntensity = glowIntensity * (1 + 0.25 * lens.zoom);
      const activeWave = reduceMotion ? 0 : waveAmplitude;

      // Soft radial ambient glow pool under cursor lens
      if (presence > 0.01) {
        const poolGrad = ctx.createRadialGradient(
          lens.x,
          lens.y,
          0,
          lens.x,
          lens.y,
          effGlowRadius * 1.15,
        );
        poolGrad.addColorStop(
          0,
          `rgba(${glowRGB.r}, ${glowRGB.g}, ${glowRGB.b}, ${(0.12 * presence * effGlowIntensity).toFixed(3)})`,
        );
        poolGrad.addColorStop(
          0.5,
          `rgba(${toRGB.r}, ${toRGB.g}, ${toRGB.b}, ${(0.05 * presence).toFixed(3)})`,
        );
        poolGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = poolGrad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let sx = d.x;
        let sy = d.y;

        // Gentle ambient wave displacement
        if (activeWave > 0) {
          sx += Math.sin(timeSec * 0.9 + d.phase) * activeWave * 0.55;
          sy += Math.cos(timeSec * 0.75 + d.phase * 1.2) * activeWave;
        }

        let px = sx;
        let py = sy;
        let rScale = 1;

        if (presence > 0.005) {
          const rx = sx - lens.x;
          const ry = sy - lens.y;
          const dist = Math.hypot(rx, ry);
          if (dist < effCursorRadius && dist > 0.001) {
            const norm = dist / effCursorRadius;
            const u = 1 - norm * norm;
            const w = u * u * u;
            const grow = 1 + effBulge * 0.65 * presence * w;
            const theta = effTwist * presence * w;
            const cosT = Math.cos(theta);
            const sinT = Math.sin(theta);
            const wx = (rx * cosT - ry * sinT) * grow;
            const wy = (rx * sinT + ry * cosT) * grow;
            px = lens.x + wx;
            py = lens.y + wy;
            rScale = 1 + 0.85 * w * presence * (1 + 0.3 * lens.zoom);
          }
        }

        if (px < -12 || px > width + 12 || py < -12 || py > height + 12) continue;

        let r = lerp(fromRGB.r, toRGB.r, d.gradT);
        let g = lerp(fromRGB.g, toRGB.g, d.gradT);
        let b = lerp(fromRGB.b, toRGB.b, d.gradT);
        let alpha = baseOpacity;

        if (presence > 0.005) {
          const gDist = Math.hypot(px - lens.x, py - lens.y) / effGlowRadius;
          if (gDist < 1) {
            const q = 1 - gDist * gDist;
            const pool = q * q * effGlowIntensity * presence;
            r = lerp(r, glowRGB.r, pool);
            g = lerp(g, glowRGB.g, pool);
            b = lerp(b, glowRGB.b, pool);
            alpha = Math.min(1, lerp(baseOpacity, 0.96, pool));
          }
        }

        ctx.beginPath();
        ctx.arc(px, py, dotRadius * rScale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    if (reduceMotion) {
      renderFrame(0, 0);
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
      renderFrame(now / 1000, dt);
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
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onDocLeave);
    };
  }, [
    dotRadius,
    dotSpacing,
    gradientFrom,
    gradientTo,
    glowColor,
    cursorRadius,
    bulgeStrength,
    twist,
    glowRadius,
    glowIntensity,
    baseOpacity,
    waveAmplitude,
  ]);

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
