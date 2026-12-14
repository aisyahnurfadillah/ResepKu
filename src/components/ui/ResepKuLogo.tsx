import type { CSSProperties } from "react";

interface ResepKuIconProps {
  size?: number;
  variant?: "primary" | "inverted";
  className?: string;
}

/**
 * Official ResepKu Taste Cream app icon (/logo-resepku.png) used consistently across
 * the opening splash, navbar, hero, UI Kit showcase, and live simulator.
 */
export function ResepKuIcon({
  size = 40,
  variant = "primary",
  className = "",
}: ResepKuIconProps) {
  const isInverted = variant === "inverted";

  return (
    <img
      src="/logo-resepku.png"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-[24%] object-cover ${
        isInverted ? "ring-1 ring-white/30" : ""
      } ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

interface ResepKuWordmarkProps {
  iconSize?: number;
  variant?: "primary" | "inverted";
  textClassName?: string;
  className?: string;
  style?: CSSProperties;
}

export function ResepKuWordmark({
  iconSize = 38,
  variant = "primary",
  textClassName = "text-xl",
  className = "",
  style,
}: ResepKuWordmarkProps) {
  const isInverted = variant === "inverted";

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-resepku leading-none tracking-[-0.02em] ${className}`}
      style={style}
    >
      <ResepKuIcon size={iconSize} variant={variant} className="shrink-0" />
      <span className={textClassName}>
        <span className={isInverted ? "font-bold text-white" : "font-bold text-[#2A211C]"}>
          Resep
        </span>
        <span className={isInverted ? "font-medium text-[#DFB084]" : "font-semibold text-[#7C5C49]"}>
          Ku
        </span>
      </span>
    </span>
  );
}
