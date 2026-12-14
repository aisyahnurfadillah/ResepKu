import { type ReactNode, useEffect, useRef, useState } from "react";

export interface LogoLoopItem {
  id: string;
  label: string;
  node: ReactNode;
  href?: string;
}

interface LogoLoopProps {
  logos: LogoLoopItem[];
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  hoverSpeed?: number;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function LogoLoop({
  logos,
  speed = 64,
  direction = "left",
  gap = 20,
  hoverSpeed = 0,
  fadeOutWidth = 0.14,
  scaleOnHover = true,
  ariaLabel = "Logo dan perangkat desain",
  className = "",
}: LogoLoopProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstListRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(3);

  const stateRef = useRef({
    offset: 0,
    velocity: direction === "left" ? speed : -speed,
    period: 0,
    hovered: false,
    focused: false,
  });

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const firstList = firstListRef.current;
    if (!root || !track || !firstList) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dirSign = direction === "left" ? 1 : -1;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const measure = () => {
      const rootW = Math.max(1, root.clientWidth);
      const listW = Math.max(1, firstList.scrollWidth);
      const period = listW + gap;
      stateRef.current.period = period;
      const needed = Math.max(3, Math.ceil((rootW * 2) / period) + 2);
      setCopies((prev) => (prev === needed ? prev : needed));
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const st = stateRef.current;
      const paused = st.hovered || st.focused;
      const targetVel = reducedMotion
        ? 0
        : paused
          ? hoverSpeed * dirSign
          : speed * dirSign;

      // React Bits SMOOTH_TAU = 0.25 exponential velocity damping
      const smoothFactor = 1 - Math.exp(-dt / 0.25);
      st.velocity += (targetVel - st.velocity) * smoothFactor;
      if (Math.abs(st.velocity - targetVel) < 0.05) {
        st.velocity = targetVel;
      }

      if (st.period > 0) {
        st.offset += st.velocity * dt;
        st.offset = ((st.offset % st.period) + st.period) % st.period;
        track.style.transform = `translate3d(${(-st.offset).toFixed(2)}px, 0px, 0px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    measure();
    startLoop();

    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(firstList);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = !!entries[0]?.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 },
    );
    io.observe(root);

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [speed, direction, gap, hoverSpeed, logos.length]);

  const spanPct = Math.max(0, Math.min(40, Math.round(fadeOutWidth * 100)));
  const maskGradient =
    spanPct > 0
      ? `linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) ${Math.round(spanPct * 0.45)}%, black ${spanPct}%, black ${100 - spanPct}%, rgba(0,0,0,0.4) ${100 - Math.round(spanPct * 0.45)}%, transparent 100%)`
      : undefined;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        stateRef.current.hovered = true;
      }}
      onMouseLeave={() => {
        stateRef.current.hovered = false;
      }}
      onFocus={() => {
        stateRef.current.focused = true;
      }}
      onBlur={() => {
        stateRef.current.focused = false;
      }}
      style={{
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
      }}
      className={`relative w-full overflow-hidden py-3.5 ${className}`}
    >
      <div
        ref={trackRef}
        style={{ gap: `${gap}px` }}
        className="flex w-max will-change-transform"
      >
        {Array.from({ length: copies }).map((_, copyIdx) => {
          const isPrimary = copyIdx === 0;
          return (
            <ul
              key={`copy-${copyIdx}`}
              ref={isPrimary ? firstListRef : undefined}
              aria-hidden={!isPrimary || undefined}
              style={{ gap: `${gap}px` }}
              className="flex shrink-0 items-center"
            >
              {logos.map((item) => {
                const inner = (
                  <span
                    className={`inline-flex items-center gap-3 px-2 py-2.5 text-[#3A2B22]/85 transition-all duration-300 ease-out ${
                      scaleOnHover
                        ? "hover:scale-[1.16] hover:text-[#2A211C]"
                        : ""
                    }`}
                  >
                    <span className="flex shrink-0 items-center justify-center">
                      {item.node}
                    </span>
                    <span className="whitespace-nowrap font-heading text-base font-extrabold tracking-tight sm:text-lg">
                      {item.label}
                    </span>
                  </span>
                );

                return (
                  <li key={`${copyIdx}-${item.id}`} className="shrink-0">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isPrimary ? 0 : -1}
                        aria-label={item.label}
                        className="inline-block focus-visible:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5C49]"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
          );
        })}
      </div>
    </div>
  );
}
