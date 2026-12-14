import { ArrowRight, Layers, PenTool, Smartphone } from "lucide-react";
import { useState } from "react";
import { TASTE_CREAM_SCREENS } from "../../data/portfolio";
import { DotField } from "../ui/DotField";
import type { LightboxImage } from "../ui/ImageLightboxModal";

interface OverviewSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

const OVERVIEW_MODES = [
  {
    id: "masalah",
    tag: "LATAR BELAKANG MASALAH",
    copy: "Banyak orang ingin memasak sendiri untuk menghemat pengeluaran, tetapi sering berhenti karena bingung menyesuaikan resep dengan alat dapur yang ada, menghitung total biaya per porsi, dan membaca teks langkah kecil saat tangan sibuk.",
    cards: [
      {
        title: "Alat Dapur Terbatas",
        meta: "Filter Rice Cooker, Kompor, Oven",
        thumb: "/demo/nasi-goreng-telur.png",
        screen: TASTE_CREAM_SCREENS[3],
      },
      {
        title: "Takaran & Biaya Porsi",
        meta: "Skala otomatis 1 sampai 50 porsi",
        thumb: "/demo/ayam-kecap-rumahan.png",
        screen: TASTE_CREAM_SCREENS[1],
      },
      {
        title: "Layar Ramah Dapur",
        meta: "Font besar 28px & pemandu suara",
        thumb: "/demo/tumis-kangkung.png",
        screen: TASTE_CREAM_SCREENS[2],
      },
    ],
  },
  {
    id: "goals",
    tag: "DESIGN GOALS",
    copy: "Merancang aplikasi resep berbahasa Indonesia yang ringan dan tenang dilihat, menyajikan filter alat sejak Beranda, kalkulator biaya bahan otomatis, serta mode membaca langkah ukuran besar.",
    cards: [
      {
        title: "06 · Beranda & Spotlight",
        meta: "5 chip cepat + badge Rp8rb",
        thumb: "/demo/ayam-kecap-rumahan.png",
        screen: TASTE_CREAM_SCREENS[0],
      },
      {
        title: "19 · Tulis & FAB Dock",
        meta: "Dikte suara & daftar bahan cepat",
        thumb: "/demo/nasi-goreng-telur.png",
        screen: TASTE_CREAM_SCREENS[4],
      },
      {
        title: "18 · Ulasan Berfoto",
        meta: "Bukti masakan pembaca & rating",
        thumb: "/demo/ulasan-pembaca-1.png",
        screen: TASTE_CREAM_SCREENS[5],
      },
    ],
  },
];

export function OverviewSection({ onZoomImage }: OverviewSectionProps) {
  const [activeTab, setActiveTab] = useState(0);
  const current = OVERVIEW_MODES[activeTab];

  const specs = [
    { icon: Smartphone, label: "Platform", value: "Mobile App UI (31 Layar)" },
    { icon: Layers, label: "Sistem Desain", value: "UI Kit ResepKu (14 Warna)" },
    { icon: PenTool, label: "Perangkat", value: "Figma, FigJam & Prototype" },
  ];

  return (
    <section id="overview" className="px-3 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Spec strip (light frosted glass cards) */}
        <div className="grid gap-4 sm:grid-cols-3">
          {specs.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-3xl border border-white/80 bg-white/75 p-5 shadow-[0_16px_40px_-20px_rgba(42,33,28,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-[#F5EFE8]/85 text-[#4A372C] shadow-xs">
                <item.icon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B6058]">
                  {item.label}
                </p>
                <p className="mt-0.5 font-heading text-base font-bold text-[#2A211C]">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Dark Warm Coffee Panel with Interactive Dot Field + Glassmorphism */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#DFB084]/25 px-6 py-12 text-white shadow-[0_28px_72px_-20px_rgba(42,33,28,0.42)] sm:rounded-[40px] sm:px-10 sm:py-14 lg:px-14"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(223, 176, 132, 0.24) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(241, 196, 174, 0.22) 0%, transparent 48%), linear-gradient(145deg, #2A1E18 0%, #3E2D24 52%, #2C201A 100%)",
          }}
        >
          <DotField
            dotRadius={1.8}
            dotSpacing={18}
            gradientFrom="#C89B73"
            gradientTo="#F4CBB5"
            glowColor="#FFF9F0"
            cursorRadius={240}
            bulgeStrength={0.64}
            twist={0.2}
            glowRadius={190}
            glowIntensity={0.95}
            baseOpacity={0.52}
            waveAmplitude={2.0}
          />

          <div className="relative z-10">
            <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl">
              Dirancang untuk masak
              <br />
              lebih tenang
            </h2>

            <p className="mt-4 text-xs font-medium tracking-wide text-[#F5EFE8]/90 sm:text-sm">
              Kenali latar belakang &amp; tujuan perancangan ResepKu:
            </p>

            {/* Frosted Glass Switcher Pills */}
            <div className="mt-5 inline-flex rounded-full border border-white/25 bg-white/[0.10] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl">
              {OVERVIEW_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`min-h-10 rounded-full px-4 text-xs font-semibold transition-all ${
                    activeTab === idx
                      ? "bg-white text-[#2A211C] shadow-sm"
                      : "text-[#F5EFE8]/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {m.id === "masalah" ? "Masalah Utama" : "Design Goals"}
                </button>
              ))}
            </div>
          </div>

          {/* Frosted Glassmorphism Split Card Floating over Interactive Dot Field */}
          <div className="mt-8 grid items-center gap-8 rounded-[28px] border border-white/25 bg-white/[0.11] p-6 text-white shadow-[0_28px_70px_-18px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.32)] backdrop-blur-xl sm:p-9 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-6">
              <span className="inline-block w-fit rounded-full border border-[#DFB084]/40 bg-[#DFB084]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5DFC9] backdrop-blur-md">
                {current.tag}
              </span>
              <p className="text-base font-medium leading-relaxed text-[#FAF7F2] sm:text-xl sm:leading-snug">
                {current.copy}
              </p>
              <div>
                <a
                  href="#empathize"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#2A211C] shadow-[0_10px_28px_rgba(0,0,0,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#FAF8F4] sm:text-sm"
                >
                  <span>Telusuri Tahap Riset</span>
                  <ArrowRight className="size-4 text-[#4A372C]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-6">
              {current.cards.map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: card.screen.src,
                      title: card.screen.title,
                      caption: card.screen.meta,
                    })
                  }
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/22 bg-white/[0.12] p-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-all hover:border-[#DFB084]/60 hover:bg-white/[0.20] hover:shadow-lg"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[#F5DFC9] transition-colors group-hover:bg-white group-hover:text-[#2A211C]">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold leading-snug text-white sm:text-base">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#F5EFE8]/85">{card.meta}</p>
                    </div>
                  </div>
                  <img
                    src={card.thumb}
                    alt={card.title}
                    width={72}
                    height={56}
                    loading="lazy"
                    className="h-14 w-16 shrink-0 rounded-xl border border-white/30 object-cover shadow-sm"
                  />
                </button>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
