import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

export interface CarouselSlideItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface CarouselProps {
  items: CarouselSlideItem[];
  activeIndex: number;
  onChange: (index: number) => void;
  loop?: boolean;
  ariaLabel?: string;
}

const STIFFNESS = 175;
const DAMPING = 26;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function wrapIndex(i: number, n: number) {
  return ((i % n) + n) % n;
}

function nearestOffset(diff: number, n: number) {
  let d = diff % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

function rubberBand(val: number, max: number) {
  if (val < 0) return -0.28 * (1 - Math.exp(val / 0.55));
  if (val > max) return max + 0.28 * (1 - Math.exp(-(val - max) / 0.55));
  return val;
}

/**
 * Uniform-height interactive 3D-tilt Carousel inspired by React Bits (reactbits.dev/components/carousel):
 * - Every slide shares the exact same compact height (460px mobile / 500px desktop) so controls stay visible in viewport
 * - Sub-stepped 240Hz spring solver (STIFFNESS=175, DAMPING=26) with single-hop 3D rotateY perspective tilt
 * - Frosted dark glass frame floating harmoniously over the Galaxy background
 */
export function Carousel({
  items,
  activeIndex,
  onChange,
  loop = true,
  ariaLabel = "Carousel Artefak Ideate",
}: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [isDragging, setIsDragging] = useState(false);

  const count = items.length;
  const canLoop = loop && count > 1;

  const engineRef = useRef({
    p: activeIndex,
    v: 0,
    target: activeIndex,
    dragging: false,
    lockedAxis: null as "x" | "y" | null,
    pointerId: -1,
    startX: 0,
    startY: 0,
    fromP: 0,
    samples: [] as Array<{ x: number; t: number }>,
    width: 1000,
    reduceMotion: false,
  });

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const scheduleTarget = useCallback(
    (normalized: number) => {
      const eng = engineRef.current;
      const diff = canLoop ? nearestOffset(normalized - eng.p, count) : normalized - eng.p;

      if (eng.reduceMotion) {
        eng.p = normalized;
        eng.target = normalized;
        eng.v = 0;
        return;
      }

      if (Math.abs(diff) > 1.2) {
        const dir = diff >= 0 ? 1 : -1;
        eng.p = normalized - dir * 0.85;
        eng.target = normalized;
        eng.v = dir * 1.4;
      } else {
        eng.target = eng.p + diff;
      }
    },
    [canLoop, count],
  );

  const goTo = useCallback(
    (nextRaw: number) => {
      if (count <= 0) return;
      const normalized = canLoop ? wrapIndex(nextRaw, count) : clamp(nextRaw, 0, count - 1);
      scheduleTarget(normalized);
      if (normalized !== activeIndex) {
        onChangeRef.current(normalized);
      }
    },
    [activeIndex, canLoop, count, scheduleTarget],
  );

  useEffect(() => {
    const eng = engineRef.current;
    if (eng.dragging) return;
    const currentWrapped = canLoop
      ? wrapIndex(Math.round(eng.target), count)
      : Math.round(eng.target);
    if (currentWrapped !== activeIndex) {
      scheduleTarget(activeIndex);
    }
  }, [activeIndex, canLoop, count, scheduleTarget]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const eng = engineRef.current;
    eng.reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateWidth = () => {
      const rect = viewport.getBoundingClientRect();
      eng.width = Math.max(260, rect.width);
    };
    updateWidth();

    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(viewport);

    const gap = 24;

    const applyPose = () => {
      const span = eng.width + gap;
      for (let i = 0; i < count; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const offset = canLoop ? nearestOffset(i - eng.p, count) : i - eng.p;
        const dist = Math.abs(offset);
        const clamped = clamp(offset, -1, 1);
        const isVisible = dist < 1.1;

        if (!isVisible) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          el.style.zIndex = "0";
          continue;
        }

        const rotY = eng.reduceMotion ? 0 : -clamped * 32;
        const scale = eng.reduceMotion ? 1 : 1 - Math.min(dist, 1) * 0.05;
        const opacity = 1 - Math.min(dist, 1) * 0.55;

        el.style.visibility = "visible";
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = dist < 0.35 ? "auto" : "none";
        el.style.zIndex = dist < 0.5 ? "10" : "2";
        el.style.transform = `translate3d(${(offset * span).toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg)`;
      }
    };

    applyPose();

    let rafId = 0;
    let lastTime = performance.now();

    const loopFrame = (now: number) => {
      rafId = window.requestAnimationFrame(loopFrame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!eng.dragging) {
        if (eng.reduceMotion) {
          eng.p = eng.target;
          eng.v = 0;
        } else {
          const steps = Math.max(1, Math.min(10, Math.ceil(dt * 240)));
          const h = dt / steps;
          for (let s = 0; s < steps; s++) {
            const force = -STIFFNESS * (eng.p - eng.target) - DAMPING * eng.v;
            eng.v += force * h;
            eng.p += eng.v * h;
          }

          if (Math.abs(eng.target - eng.p) < 0.0005 && Math.abs(eng.v) < 0.004) {
            const settled = canLoop ? wrapIndex(Math.round(eng.target), count) : Math.round(eng.target);
            eng.p = settled;
            eng.target = settled;
            eng.v = 0;
          }
        }
      }

      applyPose();
    };

    rafId = window.requestAnimationFrame(loopFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [canLoop, count]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const targetEl = e.target as HTMLElement | null;
    if (targetEl?.closest("button, a, input, select, textarea, [data-no-carousel-drag='true']")) return;
    const eng = engineRef.current;
    eng.dragging = true;
    eng.lockedAxis = null;
    eng.pointerId = e.pointerId;
    eng.startX = e.clientX;
    eng.startY = e.clientY;
    eng.fromP = eng.p;
    eng.v = 0;
    eng.samples = [{ x: e.clientX, t: performance.now() }];
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const eng = engineRef.current;
    if (!eng.dragging || e.pointerId !== eng.pointerId) return;

    const dx = e.clientX - eng.startX;
    const dy = e.clientY - eng.startY;

    if (!eng.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        eng.dragging = false;
        eng.lockedAxis = "y";
        return;
      }
      eng.lockedAxis = "x";
      setIsDragging(true);
      viewportRef.current?.setPointerCapture(e.pointerId);
    }

    const rawP = eng.fromP - dx / Math.max(260, eng.width);
    eng.p = canLoop ? rawP : rubberBand(rawP, count - 1);
    eng.target = eng.p;

    const now = performance.now();
    eng.samples.push({ x: e.clientX, t: now });
    while (eng.samples.length > 2 && now - eng.samples[0].t > 90) {
      eng.samples.shift();
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const eng = engineRef.current;
    if (!eng.dragging || e.pointerId !== eng.pointerId) return;

    const wasHorizontal = eng.lockedAxis === "x";
    eng.dragging = false;
    eng.lockedAxis = null;
    setIsDragging(false);

    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }

    if (!wasHorizontal) return;

    const now = performance.now();
    const oldest = eng.samples[0];
    const elapsed = Math.max(16, now - (oldest?.t ?? now));
    const velocity = clamp(
      (((oldest?.x ?? e.clientX) - e.clientX) / elapsed) * (1000 / Math.max(260, eng.width)),
      -10,
      10,
    );

    const travelled = eng.p - eng.fromP;
    let nextTarget = Math.round(eng.p + velocity * 0.2);

    if (nextTarget === Math.round(eng.fromP)) {
      if (Math.abs(velocity) > 0.8) {
        nextTarget = Math.round(eng.fromP) + Math.sign(velocity);
      } else if (Math.abs(travelled) > 0.16) {
        nextTarget = Math.round(eng.fromP) + Math.sign(travelled);
      }
    }

    const bounded = canLoop ? nextTarget : clamp(nextTarget, 0, count - 1);
    eng.target = bounded;
    eng.v = velocity;

    const normalized = canLoop ? wrapIndex(bounded, count) : bounded;
    if (normalized !== activeIndex) {
      onChangeRef.current(normalized);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const targetEl = e.target as HTMLElement | null;
    if (targetEl?.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(count).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden rounded-[32px] border border-[#DFB084]/30 bg-white/[0.08] p-3 shadow-[0_30px_76px_-22px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-xl sm:rounded-[36px] sm:p-4"
    >
      {/* Top Status Bar inside Frosted Dark Glass Carousel Frame */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pt-0.5 text-white sm:px-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-[#DFB084]/45 bg-[#DFB084]/15 px-3 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F5DFC9]">
            {formattedCurrent} / {formattedTotal}
          </span>
          <span className="font-heading text-sm font-bold text-white sm:text-base">
            {items[activeIndex]?.label}
          </span>
        </div>

        <span className="hidden text-xs font-medium text-[#F5EFE8]/75 sm:inline">
          Arahkan kursor ke gambar untuk auto-zoom · Gunakan panah di bawah
        </span>
      </div>

      {/* Uniform-Height 3D Perspective Viewport (exact same size across ALL 6 slides) */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ perspective: "1200px" }}
        className={`relative h-[460px] w-full overflow-hidden rounded-[24px] select-none sm:h-[500px] ${
          isDragging ? "cursor-default" : "cursor-default"
        }`}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${count}: ${item.label}`}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              willChange: "transform, opacity",
            }}
            className="absolute inset-0 overflow-y-auto rounded-[24px] border border-white/85 bg-[#FAF8F4]/95 p-4 text-[#2A211C] shadow-[0_22px_54px_-18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl sm:p-6"
          >
            {item.content}
          </div>
        ))}
      </div>

      {/* Bottom Controls: Always visible cleanly within one viewport */}
      <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-0.5 sm:px-3">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Slide sebelumnya"
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/24 sm:size-11"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {items.map((item, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Buka slide ${i + 1}: ${item.label}`}
                aria-current={active ? "true" : undefined}
                className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-white/10"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? "h-2.5 w-7 bg-[#DFB084] shadow-[0_0_12px_rgba(223,176,132,0.75)]"
                      : "size-2 bg-white/35"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Slide berikutnya"
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur-md transition-colors hover:bg-white/24 sm:size-11"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
