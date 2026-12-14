import { useEffect, useRef } from "react";

interface ShapeGridProps {
  shape?: "square" | "tile";
  cellSize?: number;
  lineWidth?: number;
  direction?: "diagonal" | "up" | "down" | "left" | "right" | "none";
  speed?: number;
  lineColor?: string;
  hoverColor?: string;
  hoverFillColor?: string;
  fillOpacity?: number;
  radius?: number;
  trail?: number;
  glow?: number;
  clickCascade?: boolean;
  className?: string;
}

interface Ripple {
  x: number;
  y: number;
  age: number;
}

const DIRECTION_VECTORS: Record<NonNullable<ShapeGridProps["direction"]>, [number, number]> = {
  diagonal: [Math.SQRT1_2, -Math.SQRT1_2],
  right: [1, 0],
  left: [-1, 0],
  up: [0, -1],
  down: [0, 1],
  none: [0, 0],
};

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function ShapeGrid({
  shape = "square",
  cellSize = 42,
  lineWidth = 1,
  direction = "diagonal",
  speed = 0.42,
  lineColor = "#DDD4C6",
  hoverColor = "#5C4033",
  hoverFillColor = "#7C5C49",
  fillOpacity = 0.12,
  radius = 1.6,
  trail = 0.65,
  glow = 0.2,
  clickCascade = true,
  className = "",
}: ShapeGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [dx, dy] = DIRECTION_VECTORS[direction];

    let width = 1;
    let height = 1;
    let offsetX = 0;
    let offsetY = 0;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    // Spring spotlight tracker for smooth hover trails
    const pointer = {
      inside: false,
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      power: 0,
    };

    const litCells = new Map<string, number>();
    const ripples: Ripple[] = [];

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const traceCell = (cx: number, cy: number) => {
      const inset = lineWidth * 0.5;
      if (shape === "tile") {
        const half = Math.max(2, cellSize * 0.5 - Math.max(inset, cellSize * 0.06));
        const r = Math.min(half, cellSize * 0.22);
        ctx.beginPath();
        ctx.roundRect(cx - half, cy - half, half * 2, half * 2, r);
      } else {
        const half = Math.max(1, cellSize * 0.5 - inset);
        ctx.beginPath();
        ctx.rect(cx - half, cy - half, half * 2, half * 2);
      }
    };

    const drawFrame = (dt: number) => {
      // Drift grid continuously
      if (!reducedMotion && speed > 0) {
        offsetX -= dx * speed * 54 * dt;
        offsetY -= dy * speed * 54 * dt;
      }

      // Spring-damped cursor spotlight
      const stiffness = 220;
      const damping = 2 * Math.sqrt(stiffness) * 0.85;
      const ax = (pointer.targetX - pointer.x) * stiffness - pointer.vx * damping;
      const ay = (pointer.targetY - pointer.y) * stiffness - pointer.vy * damping;
      pointer.vx += ax * dt;
      pointer.vy += ay * dt;
      pointer.x += pointer.vx * dt;
      pointer.y += pointer.vy * dt;

      const fadeRate = pointer.inside ? 10 : 5;
      const targetPower = pointer.inside ? 1 : 0;
      pointer.power += (targetPower - pointer.power) * (1 - Math.exp(-fadeRate * dt));

      // Decay previous cell trails
      const decay = Math.exp(-dt / Math.max(0.08, trail));
      for (const [key, val] of litCells.entries()) {
        const next = val * decay;
        if (next < 0.005) {
          litCells.delete(key);
        } else {
          litCells.set(key, next);
        }
      }

      // Apply hover spotlight intensity to nearby cells
      if (pointer.power > 0.01) {
        const reach = Math.max(radius, 0.5) * cellSize;
        const wx = pointer.x + offsetX;
        const wy = pointer.y + offsetY;
        const minI = Math.floor((wx - reach) / cellSize);
        const maxI = Math.floor((wx + reach) / cellSize);
        const minJ = Math.floor((wy - reach) / cellSize);
        const maxJ = Math.floor((wy + reach) / cellSize);

        for (let i = minI; i <= maxI; i++) {
          for (let j = minJ; j <= maxJ; j++) {
            const cellCenterX = (i + 0.5) * cellSize;
            const cellCenterY = (j + 0.5) * cellSize;
            const dist = Math.hypot(cellCenterX - wx, cellCenterY - wy);
            if (dist <= reach) {
              const intensity =
                dist < cellSize * 0.55
                  ? pointer.power
                  : smoothstep(reach, reach * 0.15, dist) * pointer.power;
              const key = `${i},${j}`;
              const prev = litCells.get(key) ?? 0;
              if (intensity > prev) litCells.set(key, intensity);
            }
          }
        }
      }

      // Advance click cascades
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rp = ripples[rIdx];
        rp.age += dt;
        const maxAge = 0.85;
        if (rp.age > maxAge) {
          ripples.splice(rIdx, 1);
          continue;
        }
        const waveRadius = rp.age * cellSize * 8.5;
        const band = cellSize * 0.85;
        const waveFade = 1 - rp.age / maxAge;
        const wx = rp.x + offsetX;
        const wy = rp.y + offsetY;
        const span = Math.ceil((waveRadius + band) / cellSize);
        const ci = Math.floor(wx / cellSize);
        const cj = Math.floor(wy / cellSize);

        for (let i = ci - span; i <= ci + span; i++) {
          for (let j = cj - span; j <= cj + span; j++) {
            const dist = Math.hypot((i + 0.5) * cellSize - wx, (j + 0.5) * cellSize - wy);
            const delta = Math.abs(dist - waveRadius);
            if (delta < band) {
              const strength = (1 - delta / band) * waveFade * 0.8;
              const key = `${i},${j}`;
              const prev = litCells.get(key) ?? 0;
              if (strength > prev) litCells.set(key, strength);
            }
          }
        }
      }

      // Clear and draw crisp base grid
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = lineColor;
      ctx.globalAlpha = 0.92;

      const modX = ((offsetX % cellSize) + cellSize) % cellSize;
      const modY = ((offsetY % cellSize) + cellSize) % cellSize;

      if (shape === "square") {
        ctx.beginPath();
        for (let x = -modX; x <= width + cellSize; x += cellSize) {
          const sx = Math.round(x) + 0.5;
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx, height);
        }
        for (let y = -modY; y <= height + cellSize; y += cellSize) {
          const sy = Math.round(y) + 0.5;
          ctx.moveTo(0, sy);
          ctx.lineTo(width, sy);
        }
        ctx.stroke();
      } else {
        const startI = Math.floor(offsetX / cellSize) - 1;
        const endI = Math.ceil((offsetX + width) / cellSize) + 1;
        const startJ = Math.floor(offsetY / cellSize) - 1;
        const endJ = Math.ceil((offsetY + height) / cellSize) + 1;
        for (let i = startI; i <= endI; i++) {
          for (let j = startJ; j <= endJ; j++) {
            const cx = (i + 0.5) * cellSize - offsetX;
            const cy = (j + 0.5) * cellSize - offsetY;
            traceCell(cx, cy);
            ctx.stroke();
          }
        }
      }

      // Draw hovered & cascading lit cells
      for (const [key, value] of litCells.entries()) {
        const sep = key.indexOf(",");
        const i = Number(key.slice(0, sep));
        const j = Number(key.slice(sep + 1));
        const cx = (i + 0.5) * cellSize - offsetX;
        const cy = (j + 0.5) * cellSize - offsetY;
        if (
          cx < -cellSize ||
          cx > width + cellSize ||
          cy < -cellSize ||
          cy > height + cellSize
        ) {
          continue;
        }

        const clamped = Math.min(1, value);
        traceCell(cx, cy);

        if (fillOpacity > 0) {
          ctx.shadowBlur = 0;
          ctx.globalAlpha = clamped * fillOpacity;
          ctx.fillStyle = hoverFillColor;
          ctx.fill();
        }

        ctx.globalAlpha = clamped * 0.72;
        if (glow > 0) {
          ctx.shadowColor = hoverColor;
          ctx.shadowBlur = glow * 14 * clamped;
        }
        ctx.strokeStyle = hoverColor;
        ctx.lineWidth = lineWidth;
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
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx < 0 || ny < 0 || nx > rect.width || ny > rect.height) {
        pointer.inside = false;
        return;
      }
      if (!pointer.inside) {
        pointer.x = nx;
        pointer.y = ny;
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.inside = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!clickCascade || reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx < 0 || ny < 0 || nx > rect.width || ny > rect.height) return;
      ripples.push({ x: nx, y: ny, age: 0 });
      if (ripples.length > 4) ripples.shift();
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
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
    shape,
    cellSize,
    lineWidth,
    direction,
    speed,
    lineColor,
    hoverColor,
    hoverFillColor,
    fillOpacity,
    radius,
    trail,
    glow,
    clickCascade,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
