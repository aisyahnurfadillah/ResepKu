import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_OWNER } from "../../data/portfolio";
import type { LightboxImage } from "../ui/ImageLightboxModal";
import { ResepKuIcon } from "../ui/ResepKuLogo";

interface HeroSectionProps {
  onZoomImage: (item: LightboxImage) => void;
  onReplayIntro?: () => void;
}

type HeroModeId = "beranda" | "kalkulator" | "masak";

interface HeroMode {
  id: HeroModeId;
  sliderLabel: string;
  screenTitle: string;
  screenSrc: string;
  screenW: number;
  screenH: number;
  hudMetricValue: string;
  hudMetricUnit: string;
  hudMetricTitle: string;
  hudMetricDesc: string;
  bars: number[];
  ringPercent: number;
  ringTitle: string;
  ringSub: string;
  radarSub: string;
  splineHighlightIdx: number;
}

const HERO_MODES: HeroMode[] = [
  {
    id: "beranda",
    sliderLabel: "BERANDA",
    screenTitle: "06 · Beranda & Filter Alat",
    screenSrc: "/screens-taste/06-beranda.png",
    screenW: 335,
    screenH: 900,
    hudMetricValue: "5",
    hudMetricUnit: "chip",
    hudMetricTitle: "Filter Alat & Harga",
    hudMetricDesc: "Saring menu lewat chip Semua, Populer, Terbaru, Alat Saya, dan Urutkan.",
    bars: [42, 68, 54, 92, 76, 62, 84],
    ringPercent: 100,
    ringTitle: "31",
    ringSub: "layar aktif ResepKu",
    radarSub: "Rice Cooker · Wajan · Oven",
    splineHighlightIdx: 0,
  },
  {
    id: "kalkulator",
    sliderLabel: "KALKULATOR",
    screenTitle: "11 · Detail & Skala Porsi",
    screenSrc: "/screens-taste/11-detail-resep.png",
    screenW: 281,
    screenH: 900,
    hudMetricValue: "20",
    hudMetricUnit: "porsi",
    hudMetricTitle: "Kalkulator Otomatis",
    hudMetricDesc: "Hitung ulang seluruh takaran bumbu dan estimasi biaya untuk 1 hingga 50 porsi.",
    bars: [30, 52, 88, 96, 65, 78, 50],
    ringPercent: 86,
    ringTitle: "Rp6rb",
    ringSub: "estimasi per porsi",
    radarSub: "Takaran & Biaya Real-time",
    splineHighlightIdx: 1,
  },
  {
    id: "masak",
    sliderLabel: "MODE MASAK",
    screenTitle: "15 · Mode Memasak Font Besar",
    screenSrc: "/screens-taste/15-mode-memasak.png",
    screenW: 331,
    screenH: 900,
    hudMetricValue: "28",
    hudMetricUnit: "px",
    hudMetricTitle: "Mode Ramah Dapur",
    hudMetricDesc: "Teks langkah ukuran besar dengan panduan suara agar mudah diikuti saat tangan sibuk.",
    bars: [58, 74, 62, 80, 95, 70, 88],
    ringPercent: 94,
    ringTitle: "2",
    ringSub: "mode baca & suara",
    radarSub: "Teks Besar · Panduan Suara",
    splineHighlightIdx: 2,
  },
];

const SPLINE_POINTS = [
  { label: "Cari", x: 18, y: 44 },
  { label: "Takar", x: 96, y: 18 },
  { label: "Masak", x: 174, y: 36 },
  { label: "Ulas", x: 248, y: 22 },
];

export function HeroSection({ onZoomImage, onReplayIntro }: HeroSectionProps) {
  const [modeIndex, setModeIndex] = useState(1);
  const reduceMotion = useReducedMotion();
  const activeMode = HERO_MODES[modeIndex];
  const peakPoint = SPLINE_POINTS[activeMode.splineHighlightIdx];

  return (
    <section id="hero" className="px-3 pb-10 pt-3 sm:px-6 sm:pb-14 sm:pt-5">
      <div className="mx-auto max-w-6xl">
        {/* Atmospheric Dusk Hero Container (inspired by Dribbble 27745271, grounded in Taste Cream tones) */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#4A372C]/30 px-5 pb-8 pt-8 text-white shadow-[0_30px_80px_-22px_rgba(42,33,28,0.45)] sm:rounded-[40px] sm:px-10 sm:pb-10 sm:pt-12 lg:px-12"
          style={{
            background:
              "radial-gradient(circle at 52% 48%, rgba(223, 176, 132, 0.42) 0%, rgba(124, 92, 73, 0.35) 28%, transparent 56%), radial-gradient(circle at 86% 24%, rgba(241, 196, 174, 0.28) 0%, transparent 46%), linear-gradient(135deg, #211814 0%, #3A2A22 42%, #5F4435 76%, #7C5843 100%)",
          }}
        >
          {/* Floating bokeh / ambient highlights (disabled if prefers-reduced-motion) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { left: "14%", top: "22%", size: "size-1.5" },
              { left: "44%", top: "14%", size: "size-2" },
              { left: "64%", top: "20%", size: "size-1.5" },
              { left: "88%", top: "14%", size: "size-2.5" },
              { left: "78%", top: "78%", size: "size-1.5" },
            ].map((dot, idx) => (
              <motion.span
                key={dot.left + dot.top}
                className={`absolute rounded-full bg-[#F5EFE8]/45 blur-[1px] ${dot.size}`}
                style={{ left: dot.left, top: dot.top }}
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -10, 0], opacity: [0.35, 0.85, 0.35] }
                }
                transition={{
                  duration: 4.5 + idx * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Main 3-Column Hero Choreography */}
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
            {/* LEFT: Editorial Display Typography */}
            <div className="min-w-0 lg:col-span-4">
              <button
                type="button"
                onClick={onReplayIntro}
                title="Putar ulang animasi logo pembuka"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <ResepKuIcon size={18} variant="inverted" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5EFE8]">
                  ResepKu · UI/UX Portfolio
                </span>
              </button>

              <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Masak,
                <br />
                tertakar.
              </h1>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5EFE8]/90 sm:text-base">
                {PORTFOLIO_OWNER.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-2.5">
                <span className="font-heading text-2xl font-extrabold text-white">
                  31 Layar
                </span>
                <span className="text-xs font-medium text-[#F5EFE8]/80 sm:text-sm">
                  User Flow · UI Kit · Figma Prototype
                </span>
              </div>
            </div>

            {/* CENTER: Floating Phone Frame + Concentric Orbital Rings */}
            <div className="relative flex min-w-0 flex-col items-center justify-center py-2 lg:col-span-4">
              {/* Outer Concentric Ring */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute size-[310px] rounded-full border border-white/15 sm:size-[390px]"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#DFB084] shadow-[0_0_12px_#DFB084]" />
              </motion.div>

              {/* Inner Concentric Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[236px] rounded-full border border-white/25 sm:size-[288px]"
              />

              {/* Central Floating Taste Cream Screen Mockup */}
              <motion.button
                type="button"
                onClick={() =>
                  onZoomImage({
                    src: activeMode.screenSrc,
                    title: activeMode.screenTitle,
                    caption: activeMode.hudMetricDesc,
                  })
                }
                aria-label={`Perbesar layar ${activeMode.screenTitle}`}
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="group relative z-10 w-[196px] overflow-hidden rounded-[30px] border-[5px] border-[#F5EFE8]/85 bg-white shadow-[0_28px_70px_-14px_rgba(0,0,0,0.65)] transition-transform hover:scale-[1.02] sm:w-[218px]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMode.id}
                    src={activeMode.screenSrc}
                    alt={activeMode.screenTitle}
                    width={activeMode.screenW}
                    height={activeMode.screenH}
                    fetchPriority="high"
                    initial={reduceMotion ? false : { opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.25 }}
                    className="aspect-[9/17.5] w-full object-cover object-top"
                  />
                </AnimatePresence>
              </motion.button>
            </div>

            {/* RIGHT: 4 Frosted-Glass Bento HUD Cards (Dribbble 27745271 Telemetry Grid) */}
            <div className="grid min-w-0 grid-cols-12 gap-3 lg:col-span-4">
              {/* Tall Left Card: Dynamic Feature Metric + Vertical Bars */}
              <div className="col-span-6 flex min-w-0 flex-col justify-between rounded-2xl border border-white/25 bg-[#2A211C]/45 p-4 backdrop-blur-xl">
                <div>
                  <p className="text-[11px] font-semibold text-[#F5EFE8]/85">
                    {activeMode.hudMetricTitle}
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-heading text-3xl font-extrabold text-white">
                      {activeMode.hudMetricValue}
                    </span>
                    <span className="text-xs font-semibold text-[#DFB084]">
                      {activeMode.hudMetricUnit}
                    </span>
                  </div>
                </div>

                {/* Live 7-bar metric equalizer */}
                <div className="my-4 flex h-16 items-end justify-between gap-1.5">
                  {activeMode.bars.map((val, i) => (
                    <motion.span
                      key={i}
                      className="w-full rounded-full bg-gradient-to-t from-[#DFB084]/70 to-white"
                      initial={false}
                      animate={{ height: `${val}%` }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />
                  ))}
                </div>

                <p className="text-[11px] leading-snug text-[#F5EFE8]/85">
                  {activeMode.hudMetricDesc}
                </p>
              </div>

              {/* Right Column inside HUD: Top Ring Card + Mid Radar Card */}
              <div className="col-span-6 flex min-w-0 flex-col gap-3">
                {/* Circular Ring Card */}
                <div className="rounded-2xl border border-white/25 bg-[#2A211C]/45 p-3.5 backdrop-blur-xl">
                  <p className="text-[11px] font-semibold text-[#F5EFE8]/85">
                    Arsitektur
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="relative flex size-12 shrink-0 items-center justify-center">
                      <svg viewBox="0 0 44 44" className="size-12 -rotate-90" aria-hidden="true">
                        <circle
                          cx="22"
                          cy="22"
                          r="18"
                          stroke="rgba(255,255,255,0.22)"
                          strokeWidth="4"
                          fill="none"
                        />
                        <circle
                          cx="22"
                          cy="22"
                          r="18"
                          stroke="#FFFFFF"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={113}
                          strokeDashoffset={113 - (113 * activeMode.ringPercent) / 100}
                          fill="none"
                        />
                      </svg>
                      <span className="absolute font-heading text-xs font-bold text-white">
                        {activeMode.ringTitle}
                      </span>
                    </div>
                    <p className="text-[11px] leading-tight text-[#F5EFE8]/90">
                      {activeMode.ringSub}
                    </p>
                  </div>
                </div>

                {/* Radar Ring Card */}
                <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/25 bg-[#2A211C]/45 p-3.5 backdrop-blur-xl">
                  <p className="text-[11px] font-semibold text-[#F5EFE8]/85">
                    Fokus Dapur
                  </p>
                  <div className="my-2 flex items-center justify-center">
                    <div className="relative flex size-12 items-center justify-center rounded-full border border-white/25">
                      <div className="size-6 rounded-full border border-white/35 bg-white/10" />
                      <span className="absolute -top-1 right-2 size-2 rounded-full bg-[#DFB084] shadow-[0_0_8px_#DFB084]" />
                    </div>
                  </div>
                  <p className="text-center text-[10.5px] font-medium text-[#F5EFE8]/85">
                    {activeMode.radarSub}
                  </p>
                </div>
              </div>

              {/* Wide Bottom Spline Flow Card */}
              <div className="col-span-12 rounded-2xl border border-white/25 bg-[#2A211C]/45 p-3.5 backdrop-blur-xl">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#F5EFE8]/90">Alur Pengguna</span>
                  <span className="text-[#DFB084]">Cari · Takar · Masak · Ulas</span>
                </div>
                <div className="mt-2">
                  <svg
                    viewBox="0 0 266 56"
                    className="h-12 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M 18 44 C 50 44, 65 18, 96 18 C 128 18, 144 36, 174 36 C 204 36, 222 22, 248 22"
                      fill="none"
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={peakPoint.x}
                      cy={peakPoint.y}
                      r="5"
                      fill="#FFFFFF"
                    />
                    <circle
                      cx={peakPoint.x}
                      cy={peakPoint.y}
                      r="9"
                      fill="rgba(223,176,132,0.4)"
                    />
                  </svg>
                  <div className="flex justify-between px-1 text-[10px] font-medium text-[#F5EFE8]/80">
                    {SPLINE_POINTS.map((p, idx) => (
                      <span
                        key={p.label}
                        className={
                          idx === activeMode.splineHighlightIdx
                            ? "font-bold text-[#DFB084]"
                            : ""
                        }
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Track Slider + Bottom CTAs (Dribbble 27745271 Bottom Dock) */}
          <div className="relative z-10 mt-8 border-t border-white/15 pt-6">
            {/* 3-Stop Interactive Mode Track */}
            <div className="mx-auto max-w-xl">
              <div className="relative grid grid-cols-3 items-center rounded-full border border-white/20 bg-[#211814]/55 p-1 backdrop-blur-md">
                {HERO_MODES.map((m, idx) => {
                  const isActive = modeIndex === idx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeIndex(idx)}
                      className={`relative z-10 min-h-10 rounded-full px-2 text-[11px] font-bold tracking-wider transition-colors sm:text-xs ${
                        isActive
                          ? "text-[#2A211C]"
                          : "text-[#F5EFE8]/80 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-mode-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.45)]"
                        />
                      )}
                      {m.sliderLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Row */}
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2.5 text-left">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#DFB084] text-xs font-extrabold text-[#2A211C]">
                  {PORTFOLIO_OWNER.initials}
                </span>
                <div>
                  <p className="text-xs font-bold text-white">{PORTFOLIO_OWNER.name}</p>
                  <p className="text-[11px] text-[#F5EFE8]/80">
                    NIM {PORTFOLIO_OWNER.nim}
                  </p>
                </div>
              </div>

              <a
                href="#prototype"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-[#2A211C] shadow-[0_14px_34px_rgba(0,0,0,0.3)] transition-transform hover:-translate-y-0.5 hover:bg-[#FAF8F4]"
              >
                <Play className="size-4 fill-current text-[#4A372C]" aria-hidden="true" />
                <span>Coba Prototype</span>
              </a>

              <a
                href={PORTFOLIO_OWNER.figmaDesignUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:text-sm"
              >
                <Sparkles className="size-4 text-[#DFB084]" aria-hidden="true" />
                <span>Buka Figma (User Flow)</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
