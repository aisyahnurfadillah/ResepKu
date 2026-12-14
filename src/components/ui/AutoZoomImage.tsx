import { useState } from "react";

interface AutoZoomImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  zoomScale?: number;
  onClick?: () => void;
  className?: string;
  imgClassName?: string;
}

/**
 * Cursor-following auto-zoom surface for Figma boards & diagrams:
 * - Hovering smoothly magnifies (default 2.2x) anchored directly to the pointer position (cursor-zoom-in, never grab hand)
 * - Marks itself with data-no-carousel-drag so hovering/inspecting never triggers carousel drag
 * - Clicking opens the fullscreen Lightbox modal
 */
export function AutoZoomImage({
  src,
  alt,
  width,
  height,
  zoomScale = 2.2,
  onClick,
  className = "",
  imgClassName = "",
}: AutoZoomImageProps) {
  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
    if (!hovered) setHovered(true);
  };

  return (
    <button
      type="button"
      data-no-carousel-drag="true"
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setHovered(false);
        setOrigin({ x: 50, y: 50 });
      }}
      onClick={onClick}
      className={`group relative overflow-hidden cursor-zoom-in ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        style={{
          transformOrigin: `${origin.x.toFixed(1)}% ${origin.y.toFixed(1)}%`,
          transform: hovered ? `scale(${zoomScale})` : "scale(1)",
        }}
        className={`transition-transform duration-200 ease-out will-change-transform ${imgClassName}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-[#2A211C]/80 px-2.5 py-1 text-[10px] font-semibold text-[#FAF7F2] backdrop-blur-md transition-opacity duration-200 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        Auto-Zoom · Klik layar penuh
      </span>
    </button>
  );
}
