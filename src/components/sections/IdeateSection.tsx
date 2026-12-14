import { ArrowUpRight, Check, Copy, Maximize2 } from "lucide-react";
import { useState } from "react";
import { RESEPKU_TYPO_SPECIMENS, TASTE_CREAM_COLOR_GROUPS } from "../../data/designSystem";
import {
  ALL_31_SCREENS,
  CRAZY8_BOARDS,
  IDEATE_FLOW_ARTIFACTS,
  IDEATE_UIKIT_BOARDS,
  LOFI_FLOWS,
  PORTFOLIO_OWNER,
  type ShowcaseScreen,
} from "../../data/portfolio";
import { AutoZoomImage } from "../ui/AutoZoomImage";
import { Carousel, type CarouselSlideItem } from "../ui/Carousel";
import { Galaxy } from "../ui/Galaxy";
import type { LightboxImage } from "../ui/ImageLightboxModal";
import { ResepKuIcon, ResepKuWordmark } from "../ui/ResepKuLogo";

interface IdeateSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

type ScreenCategoryFilter = "all" | ShowcaseScreen["category"];

const SCREEN_FILTERS: Array<{ id: ScreenCategoryFilter; label: string }> = [
  { id: "all", label: "Semua (31)" },
  { id: "onboarding", label: "Onboarding & Akun (5)" },
  { id: "beranda", label: "Beranda & Cari (9)" },
  { id: "resep", label: "Resep & Masak (4)" },
  { id: "tulis", label: "Tulis & Statistik (4)" },
  { id: "komunitas", label: "Koleksi & Ulasan (4)" },
  { id: "profil", label: "Profil & Pengaturan (5)" },
];

export function IdeateSection({ onZoomImage }: IdeateSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [screenFilter, setScreenFilter] = useState<ScreenCategoryFilter>("all");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const visibleScreens =
    screenFilter === "all"
      ? ALL_31_SCREENS
      : ALL_31_SCREENS.filter((s) => s.category === screenFilter);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      setCopiedHex(hex);
    }
  };

  const slides: CarouselSlideItem[] = [
    // Slide 0: Information Architecture with smooth Auto-Zoom
    {
      id: "ia",
      label: "Information Architecture (Sitemap)",
      content: (
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-3xl">
              <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
                Information Architecture (Sitemap ResepKu)
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-[#57524C] sm:text-sm">
                Struktur navigasi 7 cabang utama dengan penandaan prioritas fitur baru: QW (Quick Win), MP (Major Project), dan FI (Fill-in). Arahkan kursor untuk auto-zoom.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onZoomImage({
                  src: "/artifacts/information-architecture.png",
                  title: "Information Architecture (Sitemap ResepKu)",
                  caption: "Struktur 7 cabang fitur utama dilengkapi penanda QW, MP, dan FI dari matriks prioritas.",
                })
              }
              aria-label="Perbesar Information Architecture Sitemap"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#EAE2D8] bg-white px-4 text-xs font-semibold text-[#4A372C] hover:bg-[#F5EFE8]"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span>Layar Penuh</span>
            </button>
          </div>

          <AutoZoomImage
            src="/artifacts/information-architecture.png"
            alt="Diagram Information Architecture Sitemap Aplikasi ResepKu"
            width={1230}
            height={860}
            zoomScale={2.25}
            onClick={() =>
              onZoomImage({
                src: "/artifacts/information-architecture.png",
                title: "Information Architecture (Sitemap ResepKu)",
                caption: "Struktur 7 cabang fitur utama dilengkapi penanda QW, MP, dan FI dari matriks prioritas.",
              })
            }
            className="flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-[#EAE2D8] bg-white p-2.5"
            imgClassName="max-h-full w-full object-contain"
          />
        </div>
      ),
    },

    // Slide 1: Crazy 8's & Brainstorming with Auto-Zoom
    {
      id: "crazy8",
      label: "Crazy 8's & Brainstorming (4 Papan)",
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
              Crazy 8&apos;s &amp; Brainstorming (4 Papan Sketsa)
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-[#57524C] sm:text-sm">
              Eksplorasi cepat alternatif tata letak Beranda, filter alat dapur, kalkulator porsi, mode memasak, hingga penulisan resep. Arahkan kursor pada papan untuk auto-zoom.
            </p>
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {CRAZY8_BOARDS.map((board) => (
              <div
                key={board.id}
                className="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-xs font-bold text-[#2A211C] sm:text-sm">
                    {board.label}
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      onZoomImage({
                        src: board.src,
                        title: board.label,
                        caption: board.caption,
                      })
                    }
                    aria-label={`Perbesar ${board.label}`}
                    className="flex size-8 items-center justify-center rounded-full bg-[#FAF8F4] text-[#7C5C49] hover:bg-[#F5EFE8]"
                  >
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
                <AutoZoomImage
                  src={board.src}
                  alt={board.label}
                  width={board.w}
                  height={board.h}
                  zoomScale={2.15}
                  onClick={() =>
                    onZoomImage({
                      src: board.src,
                      title: board.label,
                      caption: board.caption,
                    })
                  }
                  className="mt-2 block aspect-[16/10] w-full rounded-xl border border-[#EAE2D8] bg-[#FAF8F4]"
                  imgClassName="size-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // Slide 2: Low-Fidelity Sketches with Auto-Zoom
    {
      id: "lofi",
      label: "Low-Fidelity Sketches (7 Alur)",
      content: (
        <div className="grid h-full items-stretch gap-5 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between lg:col-span-4">
            <div>
              <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
                7 Alur Low-Fidelity Wireflow
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#57524C]">
                Validasi pemicu tombol dan urutan layar dalam sketsa wireframe sebelum tahap desain High-Fidelity.
              </p>
              <ul className="mt-3 space-y-1.5">
                {LOFI_FLOWS.map((flow) => (
                  <li
                    key={flow}
                    className="rounded-xl border border-[#EAE2D8] bg-white px-3 py-2 text-xs font-semibold text-[#2A211C]"
                  >
                    {flow}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white p-3.5 lg:col-span-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h4 className="font-heading text-sm font-bold text-[#2A211C]">
                  Papan Low-Fidelity Sketches (Figma)
                </h4>
                <p className="text-[11px] text-[#6B6058]">
                  Arahkan kursor pada papan untuk auto-zoom, atau klik untuk layar penuh.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    src: "/artifacts/lofi-sketches.png",
                    title: "Low-Fidelity Wireflow Sketches (7 Alur Utama)",
                    caption: "Sketsa wireframe awal seluruh interaksi inti ResepKu sebelum tahap High-Fidelity.",
                  })
                }
                aria-label="Perbesar Low-Fidelity Sketches"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#FAF8F4] text-[#4A372C] hover:bg-[#F5EFE8]"
              >
                <Maximize2 className="size-3.5" aria-hidden="true" />
              </button>
            </div>

            <AutoZoomImage
              src="/artifacts/lofi-sketches.png"
              alt="Papan Low-Fidelity Sketches ResepKu"
              width={1375}
              height={2048}
              zoomScale={2.45}
              onClick={() =>
                onZoomImage({
                  src: "/artifacts/lofi-sketches.png",
                  title: "Low-Fidelity Wireflow Sketches (7 Alur Utama)",
                  caption: "Sketsa wireframe awal seluruh interaksi inti ResepKu sebelum tahap High-Fidelity.",
                })
              }
              className="mt-2.5 flex min-h-0 flex-1 items-center justify-center rounded-xl border border-[#EAE2D8] bg-[#FAF8F4]"
              imgClassName="max-h-full w-full object-contain"
            />
          </div>
        </div>
      ),
    },

    // Slide 3: User Flow (31 Layar) with Auto-Zoom
    {
      id: "flow",
      label: "User Flow & Hi-Fi Flow",
      content: (
        <div className="flex h-full flex-col gap-4">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
              User Flow &amp; Peta Alur 31 Layar
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-[#57524C] sm:text-sm">
              Diagram alur pengguna mulai dari autentikasi, eksplorasi resep, mode memasak, penulisan resep, hingga pengelolaan akun. Arahkan kursor untuk auto-zoom.
            </p>
          </div>

          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2">
            {IDEATE_FLOW_ARTIFACTS.map((item) => (
              <div
                key={item.id}
                className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#2A211C]">
                      {item.label}
                    </h4>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#57524C]">
                      {item.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onZoomImage({
                        src: item.src,
                        title: item.label,
                        caption: item.caption,
                      })
                    }
                    aria-label={`Perbesar ${item.label}`}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#FAF8F4] text-[#4A372C] hover:bg-[#F5EFE8]"
                  >
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                <AutoZoomImage
                  src={item.src}
                  alt={item.label}
                  width={item.w}
                  height={item.h}
                  zoomScale={2.35}
                  onClick={() =>
                    onZoomImage({
                      src: item.src,
                      title: item.label,
                      caption: item.caption,
                    })
                  }
                  className="mt-2.5 flex min-h-0 flex-1 items-center justify-center rounded-xl border border-[#EAE2D8] bg-[#141518]"
                  imgClassName="max-h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // Slide 4: UI Kit & Palet ResepKu with Auto-Zoom boards
    {
      id: "uikit",
      label: "UI Kit & Palet (14 Warna)",
      content: (
        <div className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
                UI Kit &amp; Palet Inti ResepKu (14 Warna)
              </h3>
              <p className="mt-0.5 text-xs text-[#57524C] sm:text-sm">
                4 papan UI Kit resmi dari Figma (arahkan kursor untuk auto-zoom) serta token warna interaktif copy-hex.
              </p>
            </div>
            {copiedHex && (
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#4A372C] px-3.5 py-1.5 text-xs font-semibold text-white">
                <Check className="size-3.5" aria-hidden="true" />
                Tersalin: {copiedHex}
              </span>
            )}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {IDEATE_UIKIT_BOARDS.map((board) => (
              <div
                key={board.id}
                className="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white p-2.5"
              >
                <AutoZoomImage
                  src={board.src}
                  alt={board.label}
                  width={board.w}
                  height={board.h}
                  zoomScale={2.15}
                  onClick={() =>
                    onZoomImage({
                      src: board.src,
                      title: board.label,
                      caption: board.caption,
                    })
                  }
                  className="block aspect-square w-full rounded-xl border border-[#EAE2D8] bg-[#FAF8F4]"
                  imgClassName="size-full object-cover"
                />
                <p className="mt-2 font-heading text-xs font-bold text-[#2A211C] sm:text-sm">
                  {board.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B6058]">{board.caption}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {TASTE_CREAM_COLOR_GROUPS.map((group) => (
              <div
                key={group.name}
                className="min-w-0 rounded-2xl border border-[#EAE2D8] bg-white p-3.5"
              >
                <p className="font-heading text-sm font-bold text-[#2A211C]">
                  {group.name}
                </p>
                <p className="text-xs text-[#6B6058]">{group.subtitle}</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {group.swatches.map((sw) => (
                    <button
                      key={sw.token}
                      type="button"
                      onClick={() => handleCopy(sw.hex)}
                      className="group flex w-full min-w-0 flex-col items-start rounded-xl border border-[#EAE2D8] bg-[#FAF8F4] p-2 text-left transition-colors hover:border-[#4A372C]"
                    >
                      <div
                        className="flex h-8 w-full items-center justify-end rounded-lg border border-[#EAE2D8]/80 px-2"
                        style={{ backgroundColor: sw.hex }}
                      >
                        <Copy
                          className={`size-3 opacity-0 transition-opacity group-hover:opacity-100 ${
                            sw.darkText ? "text-[#2A211C]" : "text-white"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="mt-1 w-full break-words text-[11px] font-semibold leading-snug text-[#2A211C]">
                        {sw.token}
                      </span>
                      <span className="font-mono text-[10px] text-[#6B6058]">
                        {sw.hex}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            <div className="rounded-2xl border border-[#EAE2D8] bg-white p-3.5">
              <p className="font-heading text-sm font-bold text-[#2A211C]">
                Skala Tipografi Resmi
              </p>
              <div className="mt-2.5 space-y-2">
                {RESEPKU_TYPO_SPECIMENS.map((t) => (
                  <div key={t.role} className="border-b border-[#EAE2D8] pb-2 last:border-b-0 last:pb-0">
                    <p className="text-[11px] font-semibold text-[#7C5C49]">
                      {t.role} · {t.spec}
                    </p>
                    <p className="mt-0.5 font-resepku text-xs font-semibold text-[#2A211C]">
                      {t.sample}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#EAE2D8] bg-white p-3.5">
              <p className="font-heading text-sm font-bold text-[#2A211C]">
                Logo Resmi ResepKu
              </p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                <div className="flex items-center justify-center rounded-xl border border-[#EAE2D8] bg-[#FAF8F4] p-3">
                  <ResepKuWordmark iconSize={30} textClassName="text-base" />
                </div>
                <div className="flex items-center justify-center rounded-xl bg-[#4A372C] p-3">
                  <ResepKuWordmark iconSize={30} variant="inverted" textClassName="text-base" />
                </div>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <ResepKuIcon size={36} />
                <ResepKuIcon size={28} />
                <ResepKuIcon size={20} />
                <span className="text-[11px] text-[#57524C]">
                  Variasi ukuran ikon aplikasi (Coffee #4A372C &amp; Caramel #DFB084)
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 5: Semua 31 Layar Hi-Fi with Auto-Zoom
    {
      id: "screens",
      label: "Semua 31 Layar Hi-Fi",
      content: (
        <div className="space-y-3.5">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-[#2A211C] sm:text-xl">
              Galeri Lengkap 31 Layar Desain (Figma)
            </h3>
            <p className="mt-0.5 text-xs text-[#57524C] sm:text-sm">
              Saring berdasarkan kategori, arahkan kursor pada layar untuk auto-zoom, atau klik untuk layar penuh.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SCREEN_FILTERS.map((f) => {
              const active = screenFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setScreenFilter(f.id)}
                  className={`min-h-9 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#4A372C] text-white"
                      : "border border-[#EAE2D8] bg-white text-[#57524C] hover:bg-[#F5EFE8] hover:text-[#2A211C]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleScreens.map((scr) => (
              <div
                key={scr.id}
                className="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white p-2.5"
              >
                <AutoZoomImage
                  src={scr.src}
                  alt={scr.title}
                  width={scr.w}
                  height={scr.h}
                  zoomScale={1.9}
                  onClick={() =>
                    onZoomImage({
                      src: scr.src,
                      title: scr.title,
                      caption: scr.meta,
                    })
                  }
                  className="block aspect-[9/16] w-full rounded-xl bg-[#FAF8F4]"
                  imgClassName="size-full object-cover object-top"
                />
                <div className="px-0.5 pt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-[#7C5C49]">
                    {scr.tag}
                  </span>
                  <p className="mt-0.5 font-heading text-xs font-bold text-[#2A211C]">
                    {scr.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#6B6058]">
                    {scr.meta}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="ideate" className="px-3 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Heading on seamless light canvas (no abrupt dark band jump) */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
              3. Ideate, IA, Sketches, User Flow &amp; UI Kit
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57524C] sm:text-base">
              Seluruh artefak perancangan dari file Figma ResepKu: Information Architecture, 4 papan Crazy 8&apos;s, Low-Fidelity Sketches, User Flow, UI Kit ResepKu (14 warna), hingga galeri lengkap 31 layar Hi-Fi.
            </p>
          </div>

          <a
            href={PORTFOLIO_OWNER.figmaDesignUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-panel inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full px-5 text-sm font-semibold text-[#2A211C] transition-colors hover:bg-white"
          >
            <span>Buka File Lengkap di Figma</span>
            <ArrowUpRight className="size-4 text-[#7C5C49]" aria-hidden="true" />
          </a>
        </div>

        {/* Rounded Floating Warm-Coffee Galaxy Showcase Card (consistent with Hero & Overview rhythm) */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#DFB084]/25 px-4 py-6 text-white shadow-[0_28px_72px_-20px_rgba(42,33,28,0.38)] sm:rounded-[40px] sm:px-7 sm:py-8"
          style={{
            background:
              "radial-gradient(circle at 18% 18%, rgba(166, 124, 91, 0.34) 0%, transparent 46%), radial-gradient(circle at 84% 84%, rgba(223, 176, 132, 0.22) 0%, transparent 46%), linear-gradient(155deg, #271C16 0%, #3A2A21 52%, #241914 100%)",
          }}
        >
          {/* Interactive Galaxy Starfield inside the rounded card */}
          <Galaxy
            starColors={["#FFF9F0", "#DFB084", "#F4CBB5", "#F5E6D3"]}
            starCount={210}
            speed={0.28}
            rotationSpeed={0.045}
            twinkleIntensity={0.45}
            flareIntensity={1}
            mouseRepulsion
            repulsionStrength={44}
            clickWarp
          />

          <div className="relative z-10 space-y-4">
            {/* Quick-jump pills synced with Carousel slides */}
            <div
              role="tablist"
              aria-label="Navigasi Slide Ideate ResepKu"
              className="flex flex-wrap gap-2"
            >
              {[
                "Information Architecture",
                "Crazy 8's (4 Papan)",
                "Low-Fidelity Sketches",
                "User Flow",
                "UI Kit & Palet",
                "Semua 31 Layar Hi-Fi",
              ].map((label, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlide(idx)}
                    className={`min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#DFB084] text-[#2A211C] shadow-[0_0_18px_rgba(223,176,132,0.45)]"
                        : "border border-white/20 bg-white/10 text-[#F5EFE8] backdrop-blur-md hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Uniform-Height Interactive 3D-Tilt Carousel */}
            <Carousel
              items={slides}
              activeIndex={activeSlide}
              onChange={setActiveSlide}
              loop
              ariaLabel="Carousel Artefak Ideate, IA, Sketches, User Flow, UI Kit, dan 31 Layar Hi-Fi"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
