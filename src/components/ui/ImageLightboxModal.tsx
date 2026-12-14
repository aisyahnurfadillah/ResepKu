import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useState } from "react";

export interface LightboxImage {
  src: string;
  title: string;
  caption?: string;
}

interface ImageLightboxModalProps {
  item: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightboxModal({ item, onClose }: ImageLightboxModalProps) {
  const [autoZoomEnabled, setAutoZoomEnabled] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!item) return;
    setHovered(false);
    setOrigin({ x: 50, y: 50 });
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!autoZoomEnabled || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
    if (!hovered) setHovered(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1816]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#EAE2D8]/25 bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EAE2D8] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-base font-bold text-[#2A211C] sm:text-lg">
              {item.title}
            </h3>
            {item.caption && (
              <p className="mt-0.5 text-xs text-[#6B6058] sm:text-sm">{item.caption}</p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoZoomEnabled((v) => !v)}
              className={`hidden h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors sm:inline-flex ${
                autoZoomEnabled
                  ? "border-[#4A372C] bg-[#4A372C] text-white"
                  : "border-[#EAE2D8] bg-[#FAF8F4] text-[#4A372C] hover:bg-[#F5EFE8]"
              }`}
            >
              {autoZoomEnabled ? (
                <ZoomOut className="size-3.5" aria-hidden="true" />
              ) : (
                <ZoomIn className="size-3.5" aria-hidden="true" />
              )}
              <span>{autoZoomEnabled ? "Auto-Zoom Aktif" : "Aktifkan Auto-Zoom"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau gambar"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#F5EFE8] text-[#4A372C] transition-colors hover:bg-[#EAE2D8]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          onPointerEnter={handlePointerMove}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            setHovered(false);
            setOrigin({ x: 50, y: 50 });
          }}
          className={`relative overflow-hidden bg-[#F7F5F2] p-4 sm:p-6 ${
            autoZoomEnabled ? "cursor-zoom-in" : "cursor-default"
          }`}
        >
          <img
            src={item.src}
            alt={item.title}
            style={{
              transformOrigin: `${origin.x.toFixed(1)}% ${origin.y.toFixed(1)}%`,
              transform: autoZoomEnabled && hovered ? "scale(2.35)" : "scale(1)",
            }}
            className="mx-auto max-h-[74dvh] w-auto rounded-2xl object-contain shadow-md transition-transform duration-200 ease-out will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
