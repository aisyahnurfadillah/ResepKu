import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { canUseSvgDisplacement, generateGlassMap, type GlassMode } from "../../lib/glassMap";

export interface LiquidGlassSurfaceProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  radius?: number;
  depth?: number;
  scale?: number;
  mode?: GlassMode;
  tintClassName?: string;
  as?: "div" | "header" | "nav" | "section";
  ariaLabel?: string;
}

/**
 * Multi-layered Liquid Glassmorphism container:
 * - Frosted backdrop-blur-2xl + saturate-150 fallback visible before hydration.
 * - Cached SVG feDisplacementMap refraction layer enhanced after mount.
 * - Diagonal specular sheen + crisp white top-left inner rim + warm bottom-right edge.
 * - Unfiltered foreground content layer to preserve sharp typography.
 */
export function LiquidGlassSurface({
  children,
  className = "",
  contentClassName = "",
  radius = 28,
  depth = 0.85,
  scale = 22,
  mode = "panel",
  tintClassName = "bg-white/38",
  as: Tag = "div",
  ariaLabel,
}: LiquidGlassSurfaceProps) {
  const rawId = useId().replace(/:/g, "-");
  const rootRef = useRef<HTMLDivElement>(null);
  const [mapState, setMapState] = useState<{ href: string | null; gen: number }>({
    href: null,
    gen: 0,
  });

  const filterId = `lg-${rawId}-${mapState.gen}`;

  useLayoutEffect(() => {
    const node = rootRef.current;
    if (!node || !canUseSvgDisplacement()) return;

    let raf = 0;
    let lastGeom = "";

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const geomKey = `${Math.round(rect.width)}x${Math.round(rect.height)}@${dpr.toFixed(2)}`;
        if (geomKey === lastGeom) return;
        lastGeom = geomKey;

        const href = generateGlassMap({
          width: rect.width,
          height: rect.height,
          radius,
          depth,
          dpr,
          mode,
        });
        if (href) {
          setMapState((prev) => ({ href, gen: prev.gen + 1 }));
        }
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [radius, depth, mode]);

  return (
    <Tag
      ref={rootRef as React.Ref<HTMLDivElement>}
      aria-label={ariaLabel}
      data-glass-ready={mapState.href ? "svg" : "css-fallback"}
      className={`relative overflow-hidden ${className}`}
    >
      {mapState.href && (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          className="pointer-events-none absolute size-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              key={filterId}
              x="-14%"
              y="-14%"
              width="128%"
              height="128%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={mapState.href}
                preserveAspectRatio="none"
                result="displacement-map"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacement-map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Refracted frosted glass base */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${tintClassName} backdrop-blur-2xl backdrop-saturate-[1.6]`}
        style={{
          borderRadius: "inherit",
          filter: mapState.href ? `url(#${filterId})` : undefined,
        }}
      />

      {/* Specular glossy glass reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.18)_42%,rgba(245,185,142,0.22)_100%)]"
        style={{ borderRadius: "inherit" }}
      />

      {/* Crisp luminous inner rim & glass edge bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/95 shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-2px_6px_rgba(229,139,81,0.18)]"
        style={{ borderRadius: "inherit" }}
      />

      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </Tag>
  );
}
