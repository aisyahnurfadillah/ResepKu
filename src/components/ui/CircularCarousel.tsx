import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export interface CircularCarouselItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface CircularCarouselProps {
  items: CircularCarouselItem[];
  cardMaxWidth?: number;
  stageHeightClass?: string;
  autoDrift?: boolean;
  ariaLabel?: string;
}

function wrapDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d < -180) d += 360;
  return d;
}

export function CircularCarousel({
  items,
  cardMaxWidth = 520,
  stageHeightClass = "h-[410px] sm:h-[365px]",
  autoDrift = false,
  ariaLabel = "Circular Carousel",
}: CircularCarouselProps) {
  const count = Math.max(1, items.length);
  const step = 360 / count;

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(960);
  const [angle, setAngle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  // Physics state stored in refs for silky 60fps RAF spring + momentum
  const phys = useRef({
    angle: 0,
    target: 0,
    velocity: 0,
    isDragging: false,
    startX: 0,
    startAngle: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    hovered: false,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
  });

  const [cameraTilt, setCameraTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(Math.max(280, el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Main spring & circular ring animation loop
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const p = phys.current;

      if (!p.isDragging) {
        if (autoDrift && !p.hovered && Math.abs(p.velocity) < 1 && Math.abs(p.target - p.angle) < 0.2) {
          p.target -= 6 * dt;
        }
        // Critically damped spring toward snapped target angle
        const stiffness = 115;
        const damping = 2 * Math.sqrt(stiffness) * 0.94;
        const accel = (p.target - p.angle) * stiffness - p.velocity * damping;
        p.velocity += accel * dt;
        p.angle += p.velocity * dt;

        if (Math.abs(p.target - p.angle) < 0.04 && Math.abs(p.velocity) < 0.04) {
          p.angle = p.target;
          p.velocity = 0;
        }
      }

      // Smooth subtle camera parallax tilt
      const tiltEase = 1 - Math.exp(-dt * 8);
      p.tiltX += (p.targetTiltX - p.tiltX) * tiltEase;
      p.tiltY += (p.targetTiltY - p.tiltY) * tiltEase;

      const idx = ((Math.round(-p.angle / step) % count) + count) % count;
      setAngle(p.angle);
      setActiveIndex(idx);
      setCameraTilt({ x: p.tiltX, y: p.tiltY });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [count, step, autoDrift]);

  const focusIndex = useCallback(
    (index: number) => {
      const p = phys.current;
      const desired = -index * step;
      const turns = Math.round((p.angle - desired) / 360);
      p.target = desired + turns * 360;
      p.velocity = 0;
    },
    [step],
  );

  const stepBy = useCallback(
    (delta: number) => {
      const p = phys.current;
      const currentSlot = Math.round(p.target / step);
      p.target = (currentSlot - delta) * step;
    },
    [step],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    const p = phys.current;
    p.isDragging = true;
    p.moved = false;
    p.startX = e.clientX;
    p.lastX = e.clientX;
    p.startAngle = p.angle;
    p.lastTime = performance.now();
    p.velocity = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      p.targetTiltY = nx * 3.5;
      p.targetTiltX = -ny * 2.5;
    }

    if (!p.isDragging) return;
    const dx = e.clientX - p.startX;
    if (Math.abs(dx) > 5) p.moved = true;

    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastTime) / 1000);
    const degPerPx = 155 / Math.max(280, stageWidth);
    const nextAngle = p.startAngle + dx * degPerPx;
    const instVel = ((e.clientX - p.lastX) * degPerPx) / dt;
    p.velocity = p.velocity * 0.5 + Math.max(-520, Math.min(520, instVel)) * 0.5;
    p.angle = nextAngle;
    p.target = nextAngle;
    p.lastX = e.clientX;
    p.lastTime = now;
  };

  const endDrag = () => {
    const p = phys.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    setDragging(false);
    // Momentum projection + snap to nearest slot
    const projected = p.angle + p.velocity * 0.16;
    p.target = Math.round(projected / step) * step;
  };

  const handlePointerLeave = () => {
    const p = phys.current;
    p.hovered = false;
    p.targetTiltX = 0;
    p.targetTiltY = 0;
    if (p.isDragging) endDrag();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  };

  // Responsive ring geometry so cards never overflow horizontally on 375px mobile or 1440px desktop
  const isCompact = stageWidth < 640;
  const computedCardWidth = Math.min(
    cardMaxWidth,
    Math.floor(stageWidth * (isCompact ? 0.88 : 0.56)),
  );
  const orbitRadiusX = isCompact
    ? Math.max(120, stageWidth * 0.34)
    : Math.max(250, Math.min(365, stageWidth * 0.33));
  const orbitRadiusZ = isCompact ? 110 : 190;
  const arcDrop = isCompact ? 16 : 24;

  return (
    <div className="space-y-4">
      {/* Top interactive pill tabs matching the circular ring slots */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => focusIndex(idx)}
                className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#4A372C] text-white shadow-xs"
                    : "border border-[#EAE2D8] bg-white/80 text-[#57524C] hover:bg-[#F5EFE8] hover:text-[#2A211C]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-semibold tabular-nums text-[#7C5C49]">
          0{activeIndex + 1} / 0{count} · Geser atau klik kartu samping
        </span>
      </div>

      {/* 3D Orbital Circular Carousel Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerEnter={() => {
          phys.current.hovered = true;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: "1500px" }}
        className={`relative w-full select-none overflow-hidden rounded-[26px] border border-[#EAE2D8]/80 bg-gradient-to-b from-white/55 via-[#FAF7F2]/40 to-[#EFE6DA]/55 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5C49] ${stageHeightClass} ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle orbital ring floor highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DFB084]/25"
          style={{ transform: "translate(-50%, -44%) rotateX(74deg)" }}
        />

        <div
          className="relative size-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${cameraTilt.x.toFixed(2)}deg) rotateY(${cameraTilt.y.toFixed(2)}deg)`,
          }}
        >
          {items.map((item, idx) => {
            const worldDeg = wrapDeg(idx * step + angle);
            const rad = (worldDeg * Math.PI) / 180;
            const sinA = Math.sin(rad);
            const cosA = Math.cos(rad); // 1 = front center, -1 = back center

            const x = sinA * orbitRadiusX;
            const z = (cosA - 1) * orbitRadiusZ; // front = 0, back = -2 * orbitRadiusZ
            const y = (1 - cosA) * -arcDrop * 0.5; // gentle elliptical arc lift at sides/back
            const cardRotateY = sinA * (isCompact ? -14 : -18);
            const scale = 0.78 + ((cosA + 1) / 2) * 0.22;
            const opacity = Math.max(0.28, 0.3 + ((cosA + 1) / 2) * 0.7);
            const zIndex = Math.round((cosA + 1) * 50) + 10;
            const isFront = Math.abs(worldDeg) < step * 0.45;

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (phys.current.moved) return;
                  if (!isFront) focusIndex(idx);
                }}
                style={{
                  width: `${computedCardWidth}px`,
                  zIndex,
                  opacity,
                  transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${cardRotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                  backfaceVisibility: "hidden",
                }}
                className={`absolute left-1/2 top-1/2 transition-shadow duration-200 ${
                  isFront
                    ? "cursor-default"
                    : "cursor-pointer hover:brightness-[1.02]"
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-[24px] border transition-colors ${
                    isFront
                      ? "border-[#DFB084]/75 bg-white/95 shadow-[0_24px_56px_-22px_rgba(42,33,28,0.28)] ring-1 ring-[#DFB084]/35"
                      : "border-[#EAE2D8]/90 bg-white/85 shadow-[0_14px_32px_-18px_rgba(42,33,28,0.2)]"
                  }`}
                >
                  {item.content}
                  {/* Subtle React Bits depth shade overlay on recessed cards */}
                  {!isFront && (
                    <div
                      aria-hidden="true"
                      style={{ opacity: Math.min(0.32, (1 - cosA) * 0.18) }}
                      className="pointer-events-none absolute inset-0 bg-[#3A2B22]"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Prev / Dots / Next controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label={`Kartu sebelumnya (${ariaLabel})`}
          className="inline-flex size-10 items-center justify-center rounded-full border border-[#EAE2D8] bg-white/85 text-[#4A372C] shadow-xs backdrop-blur-md transition-colors hover:bg-[#F5EFE8]"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={`dot-${item.id}`}
              type="button"
              onClick={() => focusIndex(idx)}
              aria-label={`Pilih ${item.label}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-6 bg-[#4A372C]"
                  : "w-2 bg-[#C8B9AA] hover:bg-[#8E7A6A]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label={`Kartu berikutnya (${ariaLabel})`}
          className="inline-flex size-10 items-center justify-center rounded-full border border-[#EAE2D8] bg-white/85 text-[#4A372C] shadow-xs backdrop-blur-md transition-colors hover:bg-[#F5EFE8]"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
