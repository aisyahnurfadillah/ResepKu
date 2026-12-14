import { useEffect, useRef } from "react";

interface GalaxyProps {
  starColors?: string[];
  starCount?: number;
  speed?: number;
  rotationSpeed?: number;
  twinkleIntensity?: number;
  flareIntensity?: number;
  mouseRepulsion?: boolean;
  repulsionStrength?: number;
  clickWarp?: boolean;
  className?: string;
}

interface StarParticle {
  x: number; // normalized [-1, 1]
  y: number; // normalized [-1, 1]
  z: number; // depth [0, 1]
  size: number;
  colorIdx: number;
  phase: number;
  twinkleRate: number;
  bright: boolean;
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

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Interactive Galaxy background inspired by React Bits (reactbits.dev/backgrounds/galaxy):
 * - Multi-depth streaming twinkling starfield with soft glow halos
 * - 4-point diffraction star flares (+ subtle 45deg secondary cross) on brightest stars
 * - Slow orbital rotation, Gaussian mouse repulsion, and radial click warp stretch
 * - IntersectionObserver offscreen pause & prefers-reduced-motion support
 */
export function Galaxy({
  starColors = ["#FFF9F0", "#DFB084", "#F4CBB5", "#F5E6D3"],
  starCount = 210,
  speed = 0.28,
  rotationSpeed = 0.045,
  twinkleIntensity = 0.45,
  flareIntensity = 1,
  mouseRepulsion = true,
  repulsionStrength = 44,
  clickWarp = true,
  className = "",
}: GalaxyProps) {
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

    const palette = starColors.map(parseHex);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let inView = true;

    // Deterministic seeded stars so layout looks crisp & balanced
    const stars: StarParticle[] = [];
    let seed = 4219;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < starCount; i++) {
      const sizeRand = nextRand();
      stars.push({
        x: nextRand() * 2.2 - 1.1,
        y: nextRand() * 2.2 - 1.1,
        z: nextRand(),
        size: 0.7 + sizeRand * 2.1,
        colorIdx: Math.floor(nextRand() * palette.length),
        phase: nextRand() * Math.PI * 2,
        twinkleRate: 1.4 + nextRand() * 2.4,
        bright: sizeRand > 0.84,
      });
    }

    const pointer = {
      x: 0,
      y: 0,
      smoothX: 0,
      smoothY: 0,
      inside: false,
      presence: 0,
    };

    let warpBoost = 0;
    let angle = 0;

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

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
      pointer.inside = inside;
      if (inside) {
        pointer.x = lx;
        pointer.y = ly;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!clickWarp || reduceMotion) return;
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height) {
        warpBoost = Math.min(1.6, warpBoost + 1.0);
      }
    };

    const onDocLeave = () => {
      pointer.inside = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(0, 0);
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

    const render = (nowSec: number, dt: number) => {
      if (!reduceMotion && dt > 0) {
        angle += rotationSpeed * dt;
        warpBoost *= Math.exp(-dt * 2.4);

        const targetP = pointer.inside ? 1 : 0;
        pointer.presence += (targetP - pointer.presence) * Math.min(1, dt * 5);
        pointer.smoothX += (pointer.x - pointer.smoothX) * Math.min(1, dt * 8);
        pointer.smoothY += (pointer.y - pointer.smoothY) * Math.min(1, dt * 8);
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scaleX = width * 0.62;
      const scaleY = height * 0.62;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const repRadius = 190;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reduceMotion && dt > 0) {
          s.z += (speed * 0.14 + warpBoost * 0.45) * dt;
          if (s.z >= 1) s.z -= 1;
        }

        // Depth perspective projection + gentle orbital rotation
        const depthScale = 0.45 + s.z * 0.95;
        const rx = s.x * cosA - s.y * sinA;
        const ry = s.x * sinA + s.y * cosA;
        let px = cx + rx * scaleX * depthScale;
        let py = cy + ry * scaleY * depthScale;

        // Smooth Gaussian mouse repulsion
        if (mouseRepulsion && pointer.presence > 0.01) {
          const dx = px - pointer.smoothX;
          const dy = py - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < repRadius && dist > 0.01) {
            const norm = dist / repRadius;
            const push = Math.exp(-norm * norm * 3.2) * repulsionStrength * pointer.presence;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        if (px < -30 || px > width + 30 || py < -30 || py > height + 30) continue;

        const depthFade = smoothstep(0, 0.2, s.z) * (1 - smoothstep(0.86, 1, s.z));
        const twinkle = reduceMotion
          ? 1
          : 1 - twinkleIntensity * (0.5 + 0.5 * Math.sin(nowSec * s.twinkleRate + s.phase));
        const alpha = Math.max(0.05, Math.min(1, depthFade * twinkle * (s.bright ? 0.96 : 0.72)));
        const col = palette[s.colorIdx];
        const r = s.size * (0.55 + s.z * 0.65);

        // Optional radial click-warp streak
        if (warpBoost > 0.06) {
          const vx = px - cx;
          const vy = py - cy;
          const vLen = Math.hypot(vx, vy) || 1;
          const streak = warpBoost * 22 * s.z;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - (vx / vLen) * streak, py - (vy / vLen) * streak);
          ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, r * 0.7);
          ctx.stroke();
        }

        // Soft radial glow halo
        const haloR = r * (s.bright ? 4.8 : 2.8);
        const grad = ctx.createRadialGradient(px, py, 0, px, py, haloR);
        grad.addColorStop(0, `rgba(${col.r}, ${col.g}, ${col.b}, ${(alpha * 0.85).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${col.r}, ${col.g}, ${col.b}, ${(alpha * 0.26).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp star core
        ctx.beginPath();
        ctx.arc(px, py, r * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 247, ${alpha.toFixed(3)})`;
        ctx.fill();

        // 4-point diffraction flare spikes on brightest stars (+ fainter 45deg secondary cross)
        if (s.bright && flareIntensity > 0) {
          const spikeLen = r * 5.2 * flareIntensity * twinkle;
          ctx.save();
          ctx.translate(px, py);
          ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${(alpha * 0.58).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(-spikeLen, 0);
          ctx.lineTo(spikeLen, 0);
          ctx.moveTo(0, -spikeLen);
          ctx.lineTo(0, spikeLen);
          ctx.stroke();

          const diagLen = spikeLen * 0.45;
          ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${(alpha * 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(-diagLen, -diagLen);
          ctx.lineTo(diagLen, diagLen);
          ctx.moveTo(-diagLen, diagLen);
          ctx.lineTo(diagLen, -diagLen);
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    if (reduceMotion) {
      render(0, 0);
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
  }, [
    starColors,
    starCount,
    speed,
    rotationSpeed,
    twinkleIntensity,
    flareIntensity,
    mouseRepulsion,
    repulsionStrength,
    clickWarp,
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
