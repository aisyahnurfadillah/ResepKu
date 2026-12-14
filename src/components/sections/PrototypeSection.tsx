import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  FIGMA_PROTOTYPE_SCREENS,
  type FigmaHotspot,
  type FigmaScreenId,
} from "../../data/figmaPrototype";
import { PORTFOLIO_OWNER } from "../../data/portfolio";
import { ShapeGrid } from "../ui/ShapeGrid";

export function PrototypeSection() {
  const [viewMode, setViewMode] = useState<"interactive" | "figma">("interactive");
  const [screen, setScreen] = useState<FigmaScreenId>("06-beranda");
  const [, setHistory] = useState<FigmaScreenId[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [flashHotspots, setFlashHotspots] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const flashTimerRef = useRef<number | null>(null);

  const activeConfig = FIGMA_PROTOTYPE_SCREENS[screen];
  const filterConfig = FIGMA_PROTOTYPE_SCREENS["09-modal-filter"];

  // Reset vertical scroll when switching screens
  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [screen]);

  // Preload immediate next-hop Figma screens so clicks respond instantaneously
  useEffect(() => {
    const targets = new Set<FigmaScreenId>();
    for (const spot of activeConfig.hotspots) {
      if (spot.target === "__OPEN_FILTER__") {
        targets.add("09-modal-filter");
      } else if (spot.target !== "__BACK__") {
        targets.add(spot.target);
      }
    }
    targets.forEach((id) => {
      const img = new Image();
      img.src = FIGMA_PROTOTYPE_SCREENS[id].image;
    });
  }, [activeConfig]);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const triggerHotspotHint = () => {
    setFlashHotspots(true);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashHotspots(false);
    }, 650);
  };

  const navigateTo = (target: FigmaHotspot["target"]) => {
    if (target === "__OPEN_FILTER__") {
      setFilterOpen(true);
      return;
    }

    if (target === "__BACK__") {
      if (filterOpen) {
        setFilterOpen(false);
        return;
      }
      setHistory((prev) => {
        if (prev.length === 0) {
          setScreen("06-beranda");
          return prev;
        }
        const nextHistory = prev.slice(0, -1);
        setScreen(prev[prev.length - 1]);
        return nextHistory;
      });
      return;
    }

    setFilterOpen(false);
    if (target === screen) return;
    setHistory((prev) => [...prev.slice(-15), screen]);
    setScreen(target);
  };

  return (
    <section
      id="prototype"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F2EB] via-[#F8F6F1] to-[#F2EFE8] px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* React Bits Shape Grid adapted for warm light canvas */}
      <ShapeGrid
        shape="square"
        cellSize={44}
        lineWidth={1}
        direction="diagonal"
        speed={0.42}
        lineColor="#DDD4C6"
        hoverColor="#5C4033"
        hoverFillColor="#7C5C49"
        fillOpacity={0.13}
        radius={1.6}
        trail={0.65}
        glow={0.2}
        clickCascade
      />

      {/* Soft top & bottom edge fade so Shape Grid blends seamlessly with neighboring sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F2F1EC] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F2F1EC] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header 4. Prototype Interaktif */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
              4. Prototype Interaktif
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#57524C]">
              Coba langsung alur desain ResepKu secara interaktif di bawah ini, atau buka file desain lengkap langsung di Figma.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="glass-panel inline-flex rounded-full p-1">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                  viewMode === "interactive"
                    ? "bg-[#4A372C] text-white"
                    : "text-[#57524C] hover:text-[#2A211C]"
                }`}
              >
                Simulasi Interaktif
              </button>
              <button
                type="button"
                onClick={() => setViewMode("figma")}
                className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                  viewMode === "figma"
                    ? "bg-[#4A372C] text-white"
                    : "text-[#57524C] hover:text-[#2A211C]"
                }`}
              >
                Embed Figma
              </button>
            </div>

            <a
              href={PORTFOLIO_OWNER.figmaDesignUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2A211C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4A372C]"
            >
              <span>Buka di Figma</span>
              <ArrowUpRight className="size-4 text-[#DFB084]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {viewMode === "figma" ? (
          <div className="glass-panel mt-8 overflow-hidden rounded-[28px] p-4 sm:p-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EAE2D8] bg-[#FAF8F4]">
              <iframe
                title="Figma ResepKu punya Dilla"
                src={PORTFOLIO_OWNER.figmaProtoEmbedUrl}
                className="size-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#6B6058]">
                Jika pratinjau Figma belum tampil karena pengaturan privasi browser, buka langsung melalui tombol di samping.
              </p>
              <a
                href={PORTFOLIO_OWNER.figmaDesignUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#EAE2D8] bg-[#F5EFE8] px-4 text-xs font-semibold text-[#4A372C] hover:bg-[#EAE2D8]"
              >
                <span>Buka Layar Penuh di Figma</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex justify-center rounded-[36px] border border-white/75 bg-white/35 px-3 py-8 shadow-[0_24px_64px_-28px_rgba(42,33,28,0.14)] backdrop-blur-[5px] sm:px-8 sm:py-11">
            {/* Authentic iPhone 18 Pro Max Hardware Frame */}
            <div className="relative w-full max-w-[336px] sm:max-w-[376px] sm:px-[5px]">
              {/* Left Titanium Side Buttons: Action + Volume Up + Volume Down */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[118px] hidden h-7 w-[4px] rounded-l-[3px] bg-gradient-to-b from-[#6F5E52] via-[#3A2F29] to-[#231B17] shadow-xs sm:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[168px] hidden h-12 w-[4px] rounded-l-[3px] bg-gradient-to-b from-[#6F5E52] via-[#3A2F29] to-[#231B17] shadow-xs sm:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[232px] hidden h-12 w-[4px] rounded-l-[3px] bg-gradient-to-b from-[#6F5E52] via-[#3A2F29] to-[#231B17] shadow-xs sm:block"
              />

              {/* Right Titanium Side Buttons: Power + Recessed Camera Control */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-[186px] hidden h-[74px] w-[4px] rounded-r-[3px] bg-gradient-to-b from-[#6F5E52] via-[#3A2F29] to-[#231B17] shadow-xs sm:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-[448px] hidden h-12 w-[3.5px] rounded-r-[3px] bg-gradient-to-b from-[#8C7564] via-[#534238] to-[#3A2E27] shadow-xs sm:block"
              />

              {/* Outer Brushed Titanium Metallic Band */}
              <div className="rounded-[54px] bg-gradient-to-br from-[#7B685B] via-[#2F251F] to-[#56453A] p-[2.5px] shadow-[0_38px_86px_-22px_rgba(42,33,28,0.48),0_12px_28px_-12px_rgba(42,33,28,0.28)]">
                {/* Matte Dark Titanium Inner Bezel */}
                <div className="rounded-[51.5px] bg-gradient-to-b from-[#231B17] via-[#130E0C] to-[#1B1411] p-[9px] ring-1 ring-inset ring-white/15">
                  {/* Display Glass Edge */}
                  <div className="relative overflow-hidden rounded-[42.5px] bg-[#FDFBF8] ring-1 ring-black/60">
                    {/* Floating Dynamic Island aligned inside the Figma status bar */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-[9px] z-30 flex h-[23px] w-[96px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0C0A09] px-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.28)] ring-1 ring-white/10 sm:h-[25px] sm:w-[104px]"
                    >
                      <span className="size-[9px] rounded-full bg-[#1C2330] ring-1 ring-[#3A4A63]/50" />
                    </div>

                    {/* True 9:19.5 ProMotion Display Viewport */}
                    <div
                      ref={viewportRef}
                      onClick={triggerHotspotHint}
                      aria-label={`Prototype Figma ResepKu: ${activeConfig.title}`}
                      className="relative aspect-[9/19.5] w-full overflow-x-hidden overflow-y-auto bg-[#FDFBF8] no-scrollbar"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={screen}
                          initial={{ opacity: 0.72, scale: 0.992 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.72, scale: 0.995 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="relative w-full"
                        >
                          <img
                            src={activeConfig.image}
                            alt={`Layar Figma ResepKu: ${activeConfig.title}`}
                            draggable={false}
                            className="block h-auto w-full select-none"
                          />

                          {/* Exact Interactive Figma Hotspots */}
                          {activeConfig.hotspots.map((spot) => (
                            <button
                              key={`${screen}-${spot.id}`}
                              type="button"
                              aria-label={spot.label}
                              title={spot.label}
                              onClick={(e) => {
                                e.stopPropagation();
                                navigateTo(spot.target);
                              }}
                              style={{
                                top: `${spot.top}%`,
                                left: `${spot.left}%`,
                                width: `${spot.width}%`,
                                height: `${spot.height}%`,
                              }}
                              className={`absolute z-10 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5C49] ${
                                spot.rounded ?? "rounded-xl"
                              } ${
                                flashHotspots
                                  ? "bg-[#DFB084]/32 ring-2 ring-[#7C5C49]/80"
                                  : "bg-transparent hover:bg-[#DFB084]/12 active:bg-[#4A372C]/15"
                              }`}
                            />
                          ))}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Figma Modal Filter Bottom-Sheet Overlay (Screen 09) */}
                    <AnimatePresence>
                      {filterOpen && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          onClick={() => setFilterOpen(false)}
                          className="absolute inset-0 z-20 flex items-end bg-[#1D1612]/42 p-2.5 backdrop-blur-[2px]"
                        >
                          <motion.div
                            initial={{ y: 36, opacity: 0.85 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 36, opacity: 0 }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full overflow-hidden rounded-[28px] bg-white shadow-2xl"
                          >
                            <img
                              src={filterConfig.image}
                              alt="Modal Filter ResepKu (Figma)"
                              draggable={false}
                              className="block h-auto w-full select-none"
                            />
                            {filterConfig.hotspots.map((spot) => (
                              <button
                                key={`filter-${spot.id}`}
                                type="button"
                                aria-label={spot.label}
                                title={spot.label}
                                onClick={() => navigateTo(spot.target)}
                                style={{
                                  top: `${spot.top}%`,
                                  left: `${spot.left}%`,
                                  width: `${spot.width}%`,
                                  height: `${spot.height}%`,
                                }}
                                className={`absolute z-10 cursor-pointer transition-colors hover:bg-[#DFB084]/15 active:bg-[#4A372C]/15 ${
                                  spot.rounded ?? "rounded-xl"
                                }`}
                              />
                            ))}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Floating iPhone Home Indicator */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-[6px] left-1/2 z-30 h-[4px] w-[118px] -translate-x-1/2 rounded-full bg-[#1C1613]/75"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
