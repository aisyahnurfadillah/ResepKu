import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface DepthCarouselPhoto {
  src: string;
  title: string;
  caption: string;
  w?: number;
  h?: number;
}

interface DepthCarouselProps {
  items: DepthCarouselPhoto[];
  cardWidth?: number;
  cardHeight?: number;
  spread?: number;
  depth?: number;
  tilt?: number;
  blur?: number;
  falloff?: number;
  onZoomActive?: (item: DepthCarouselPhoto) => void;
  className?: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function DepthCarousel({
  items,
  cardWidth = 250,
  cardHeight = 345,
  spread = 76,
  depth = 190,
  tilt = 20,
  blur = 3.5,
  falloff = 0.16,
  onZoomActive,
  className = "",
}: DepthCarouselProps) {
  const n = Math.max(1, items.length);
  const rootRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(420);
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);

  const animRef = useRef({
    pos: 0,
    startPos: 0,
    targetPos: 0,
    startTime: 0,
    duration: 650,
    animating: false,
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const sync = () => setContainerWidth(Math.max(260, el.clientWidth));
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Silky power3.out tween loop matching React Bits DepthCarousel
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      const a = animRef.current;
      if (a.animating && !a.isDragging) {
        const t = a.duration <= 0 ? 1 : clamp((now - a.startTime) / a.duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3); // power3.out
        a.pos = a.startPos + (a.targetPos - a.startPos) * eased;
        setPos(a.pos);

        if (t >= 1) {
          a.animating = false;
          const wrapped = ((Math.round(a.targetPos) % n) + n) % n;
          a.pos = wrapped;
          a.targetPos = wrapped;
          setPos(wrapped);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [n]);

  const tweenTo = useCallback((target: number) => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = animRef.current;
    a.startPos = a.pos;
    a.targetPos = target;
    a.startTime = performance.now();
    a.duration = reducedMotion ? 0 : 640;
    a.animating = true;
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      const a = animRef.current;
      const base = a.animating ? a.targetPos : Math.round(a.pos);
      tweenTo(base + delta);
    },
    [tweenTo],
  );

  const focusIndex = useCallback(
    (index: number) => {
      const a = animRef.current;
      const current = a.animating ? a.targetPos : a.pos;
      let diff = ((index - current) % n + n) % n;
      if (diff > n / 2) diff -= n;
      tweenTo(current + diff);
    },
    [n, tweenTo],
  );

  const sc = clamp(containerWidth / (cardWidth + Math.abs(spread) * 1.85 + 72), 0.62, 1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-dc-control='true']")) return;
    const a = animRef.current;
    a.animating = false;
    a.isDragging = true;
    a.moved = false;
    a.dragStartX = e.clientX;
    a.lastX = e.clientX;
    a.dragStartPos = a.pos;
    a.lastTime = performance.now();
    a.velocity = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = animRef.current;
    if (!a.isDragging) return;
    const dx = e.clientX - a.dragStartX;
    if (Math.abs(dx) > 4) a.moved = true;

    const now = performance.now();
    const dt = Math.max(8, now - a.lastTime);
    const stepPx = Math.max(cardWidth * 0.55 * sc, 56);
    const nextPos = a.dragStartPos - dx / stepPx;
    a.velocity = (e.clientX - a.lastX) / dt;
    a.pos = nextPos;
    a.lastX = e.clientX;
    a.lastTime = now;
    setPos(nextPos);
  };

  const finishDrag = () => {
    const a = animRef.current;
    if (!a.isDragging) return;
    a.isDragging = false;
    setDragging(false);
    const stepPx = Math.max(cardWidth * 0.55 * sc, 56);
    const projected = a.pos - (a.velocity * 180) / stepPx;
    tweenTo(Math.round(projected));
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

  const activeIdx = ((Math.round(pos) % n) + n) % n;
  const activeItem = items[activeIdx] ?? items[0];

  return (
    <div className={`flex flex-1 flex-col gap-3 ${className}`}>
      <div
        ref={rootRef}
        role="region"
        aria-label="Galeri Foto Usability Testing"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ perspective: "1400px", perspectiveOrigin: "50% 50%" }}
        className={`relative flex min-h-[400px] w-full flex-1 select-none items-center justify-center overflow-hidden rounded-[24px] border border-[#EAE2D8]/80 bg-gradient-to-br from-[#F7F1E8]/85 via-white/70 to-[#EDE2D4]/85 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5C49] sm:min-h-[455px] ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((item, i) => {
            let d = i - pos;
            if (n > 1) {
              d = ((d % n) + n) % n;
              // Keep 2-card deck showing the receding card on the right depth stack cleanly
              if (n === 2) {
                if (d > 1.35) d -= n;
              } else if (d > n / 2) {
                d -= n;
              }
            }

            const back = Math.max(0, d);
            const shown = Math.abs(d) <= Math.max(2, n) + 0.4;
            const tx = spread * d - (n === 2 ? spread * 0.28 : 0);
            const tz = -depth * back;
            const ry = tilt * clamp(d, 0, 1);
            const zIndex = Math.round(2000 - d * 20);
            const opacity = !shown ? 0 : d < 0 ? Math.max(0, 1 + d) : 1;
            const brightness = Math.max(0.45, 1 - back * falloff);
            const blurPx = blur > 0 ? Math.min(blur, back * (blur * 0.72)) : 0;
            const tintOpacity = clamp(back * falloff * 1.4, 0, 0.52);
            const isActive = Math.abs(d) < 0.25;

            return (
              <div
                key={item.src}
                onClick={() => {
                  if (animRef.current.moved) return;
                  if (isActive) {
                    onZoomActive?.(item);
                  } else {
                    focusIndex(i);
                  }
                }}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  borderRadius: "20px",
                  zIndex,
                  opacity,
                  pointerEvents: shown && opacity > 0.05 ? "auto" : "none",
                  transform: `translate(-50%, -50%) scale(${sc.toFixed(3)}) translateX(${tx.toFixed(1)}px) translateZ(${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`,
                  filter: `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`,
                }}
                className={`group absolute left-1/2 top-1/2 origin-center overflow-hidden border border-white/75 bg-[#2A211C] shadow-[0_28px_56px_-20px_rgba(42,33,28,0.52),0_10px_22px_-12px_rgba(42,33,28,0.34)] ${
                  isActive ? "cursor-zoom-in" : "cursor-pointer"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  width={item.w}
                  height={item.h}
                  draggable={false}
                  loading="lazy"
                  className="pointer-events-none size-full object-cover"
                />

                {/* React Bits DepthCarousel Warm Coffee multiply depth tint */}
                <span
                  aria-hidden="true"
                  style={{ opacity: tintOpacity }}
                  className="pointer-events-none absolute inset-0 bg-[#2C1F18] mix-blend-multiply"
                />

                {/* Subtle active card corner zoom affordance */}
                {isActive && onZoomActive && (
                  <button
                    type="button"
                    data-dc-control="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      onZoomActive(item);
                    }}
                    aria-label={`Perbesar ${item.title}`}
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/50 bg-[#2A211C]/72 text-white shadow-md backdrop-blur-md transition-transform hover:scale-105 hover:bg-[#4A372C]"
                  >
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Left / Right Glass Arrow Controls */}
        {n > 1 && (
          <>
            <button
              type="button"
              data-dc-control="true"
              onClick={() => stepBy(-1)}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 z-[3000] flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#2A211C]/62 text-white backdrop-blur-md transition-colors hover:bg-[#4A372C]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-dc-control="true"
              onClick={() => stepBy(1)}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 z-[3000] flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#2A211C]/62 text-white backdrop-blur-md transition-colors hover:bg-[#4A372C]"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>

            {/* Bottom Glass Indicator Pill */}
            <div
              data-dc-control="true"
              className="absolute bottom-3.5 left-1/2 z-[3000] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-[#2A211C]/58 px-3 py-1.5 backdrop-blur-md"
            >
              {items.map((item, idx) => (
                <button
                  key={`dc-dot-${item.src}`}
                  type="button"
                  onClick={() => focusIndex(idx)}
                  aria-label={`Tampilkan ${item.title}`}
                  className={`h-[7px] rounded-full transition-all duration-300 ${
                    idx === activeIdx
                      ? "w-5 bg-white"
                      : "w-[7px] bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Synchronized Active Photo Caption Strip */}
      <div className="glass-card flex items-start justify-between gap-3 rounded-2xl px-4 py-3">
        <div className="min-w-0">
          <p className="font-heading text-xs font-bold leading-snug text-[#2A211C] sm:text-[13px]">
            {activeItem.title}
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-[#6B6058]">
            {activeItem.caption}
          </p>
        </div>
        <span className="mt-0.5 shrink-0 rounded-full bg-[#F5EFE8] px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#4A372C]">
          0{activeIdx + 1} / 0{n}
        </span>
      </div>
    </div>
  );
}
