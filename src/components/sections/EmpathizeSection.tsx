import { BarChart3, ClipboardList, Eye, Maximize2, Users } from "lucide-react";
import { useState } from "react";
import {
  COMPETITIVE_SUMMARY,
  EMPATHIZE_INSIGHTS,
  USER_PERSONAS,
} from "../../data/portfolio";
import { BounceCards } from "../ui/BounceCards";
import type { LightboxImage } from "../ui/ImageLightboxModal";
import { RippleGrid } from "../ui/RippleGrid";

interface EmpathizeSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

type ResearchTab = "personas" | "journey" | "competitive";

const PERSONA_CARD_COPY: Record<string, { shortSummary: string; shortNeed: string }> = {
  mutya: {
    shortSummary:
      "Masak sendiri malam hari di kost agar hemat memakai rice cooker dan satu wajan.",
    shortNeed: "Filter alat dapur, bahan sekitar kost, dan porsi hemat 1 orang.",
  },
  dewi: {
    shortSummary:
      "Memasak 3-4 lauk setiap subuh untuk kantin dan mencari variasi menu yang murah.",
    shortNeed: "Skala otomatis hingga 50 porsi stabil beserta perkiraan modal.",
  },
  sunarti: {
    shortSummary:
      "Ibu rumah tangga yang rutin memasak harian dan aktif berbagi resep ke komunitas.",
    shortNeed: "Tulis resep lewat suara, foto berurutan, dan statistik pembaca.",
  },
  rosida: {
    shortSummary:
      "Memasak harian untuk keluarga dan sering ikut rewang menyiapkan puluhan porsi.",
    shortNeed: "Teks langkah besar, panduan suara, dan takaran bumbu porsi besar.",
  },
};

const COMPETITOR_CARD_COPY: Record<string, { shortStrength: string; shortGap: string }> = {
  Cookpad: {
    shortStrength: "Komunitas besar, koleksi resep rumahan melimpah, dan fitur Cooksnap.",
    shortGap: "Takaran belum otomatis sesuai porsi dan belum ada perkiraan biaya.",
  },
  "Yummy App": {
    shortStrength: "Memiliki filter budget, info gizi harian, serta program Kreasiku.",
    shortGap: "Sebagian resep berbayar dan belum ada skala otomatis 50 porsi.",
  },
  "Dapur Umamy": {
    shortStrength: "Fokus gizi (NutriExpert), gamifikasi koin, dan waktu masak jelas.",
    shortGap: "Dominan promosi produk merek serta belum ada pengatur porsi dan modal.",
  },
};

export function EmpathizeSection({ onZoomImage }: EmpathizeSectionProps) {
  const [activeTab, setActiveTab] = useState<ResearchTab>("personas");
  const [activePersonaIdx, setActivePersonaIdx] = useState(0);
  const [activeCompIdx, setActiveCompIdx] = useState(0);

  const selectedPersona = USER_PERSONAS[activePersonaIdx] ?? USER_PERSONAS[0];
  const selectedComp = COMPETITIVE_SUMMARY[activeCompIdx] ?? COMPETITIVE_SUMMARY[0];

  const methods = [
    {
      icon: Users,
      title: "Wawancara 4 Responden Nyata",
      desc: "Wawancara mendalam terhadap mahasiswa kost (Mutya), penjual kantin UMKM (Dewi), penulis resep (Sunarti), dan ibu rumah tangga/rewang (Rosida).",
    },
    {
      icon: Eye,
      title: "User Persona & Journey Map",
      desc: "Memetakan tujuan, emosi, hambatan dapur, hingga peluang solusi pada 5 tahapan pengalaman memasak masing-masing responden.",
    },
    {
      icon: BarChart3,
      title: "Competitive Analysis",
      desc: "Membandingkan fitur, layanan, harga, keunggulan, dan celah dari Cookpad, Yummy App, serta Dapur Umamy.",
    },
  ];

  const personaBounceItems = USER_PERSONAS.map((persona, idx) => {
    const copy = PERSONA_CARD_COPY[persona.id] ?? {
      shortSummary: persona.summary,
      shortNeed: persona.coreNeed,
    };

    return {
      id: persona.id,
      ariaLabel: `User Persona ${persona.name}, ${persona.role}`,
      content: (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-white via-[#FAF7F2] to-[#F2E9DE] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#4A372C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#DFB084]">
                Persona 0{idx + 1}
              </span>
              <span className="text-[11px] font-semibold text-[#7C5C49]">
                {persona.age}
              </span>
            </div>
            <h4 className="mt-2 font-heading text-base font-extrabold text-[#2A211C]">
              {persona.name}
            </h4>
            <p className="text-[11px] font-semibold text-[#7C5C49]">
              {persona.role} · {persona.location}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
              {copy.shortSummary}
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-[#EAE2D8] bg-white/90 px-3 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#4A372C]">
              Fokus Utama
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#2A211C]">
              {copy.shortNeed}
            </p>
          </div>
        </div>
      ),
    };
  });

  const journeyBounceItems = USER_PERSONAS.map((persona, idx) => ({
    id: `journey-${persona.id}`,
    ariaLabel: `Buka User Journey Map ${persona.name}`,
    onClick: () =>
      onZoomImage({
        src: persona.journeySrc,
        title: `User Journey Map · ${persona.name} (${persona.role})`,
        caption: "Pemetaan aktivitas, emosi, pain point, dan peluang solusi pada 5 tahapan pengalaman pengguna.",
      }),
    content: (
      <div className="flex h-full flex-col justify-between bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5C49]">
              Journey 0{idx + 1}
            </span>
            <h4 className="font-heading text-sm font-extrabold text-[#2A211C]">
              {persona.name}
            </h4>
          </div>
          <span className="flex size-7 items-center justify-center rounded-full bg-[#F5EFE8] text-[#4A372C]">
            <Maximize2 className="size-3.5" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-2 flex-1 overflow-hidden rounded-xl border border-[#EAE2D8] bg-[#FAF8F4]">
          <img
            src={persona.journeySrc}
            alt={`User Journey Map ${persona.name}`}
            width={persona.journeyW}
            height={persona.journeyH}
            loading="lazy"
            className="size-full object-cover object-left-top"
          />
        </div>

        <p className="mt-2 px-0.5 text-[11px] font-medium text-[#6B6058]">
          {persona.role} · Klik untuk perbesar
        </p>
      </div>
    ),
  }));

  const competitiveBounceItems = COMPETITIVE_SUMMARY.map((comp, idx) => {
    const copy = COMPETITOR_CARD_COPY[comp.name] ?? {
      shortStrength: comp.strength,
      shortGap: comp.gap,
    };

    return {
      id: comp.name.toLowerCase(),
      ariaLabel: `Competitive Analysis ${comp.name}`,
      content: (
        <div className="flex h-full flex-col justify-between bg-gradient-to-br from-white via-[#FAF7F2] to-[#F2E9DE] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#4A372C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#DFB084]">
                Kompetitor 0{idx + 1}
              </span>
              <span className="rounded-full border border-[#EAE2D8] bg-white px-2.5 py-0.5 text-xs font-bold text-[#4A372C]">
                {comp.rating}
              </span>
            </div>
            <h4 className="mt-2.5 font-heading text-lg font-extrabold text-[#2A211C]">
              {comp.name}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">
              <strong className="text-[#2A211C]">Unggul:</strong> {copy.shortStrength}
            </p>
          </div>

          <div className="mt-3 rounded-xl border border-[#EAE2D8] bg-white/90 px-3 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#B83B32]">
              Celah Peluang
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#2A211C]">
              {copy.shortGap}
            </p>
          </div>
        </div>
      ),
    };
  });

  return (
    <section
      id="empathize"
      className="relative overflow-x-clip px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Interactive Ripple Grid as the base background layer of Empathize */}
      <RippleGrid
        color="#6E5241"
        cellSize={46}
        lineWidth={1}
        rippleStrength={1.05}
        rippleSpeed={0.9}
        rippleInterval={2.8}
        fade={0.5}
        opacity={0.78}
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            1. Empathize
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57524C]">
            Menggali kebutuhan nyata pengguna dari wawancara 4 profil berbeda, pemetaan User Persona, User Journey Map, serta analisis kompetitor aplikasi resep di Indonesia.
          </p>
        </div>

        {/* Metodologi Riset */}
        <div className="grid gap-4 md:grid-cols-3">
          {methods.map((m) => (
            <div
              key={m.title}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-2xl border border-white/80 bg-[#F5EFE8]/85 text-[#4A372C] shadow-xs">
                <m.icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#2A211C]">
                {m.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Artefak Riset Pengguna dengan Bounce Cards (Glassmorphism) */}
        <div className="glass-panel rounded-[28px] p-6 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#2A211C]">
                Artefak Riset Pengguna
              </h3>
              <p className="mt-1 text-sm text-[#57524C]">
                Arahkan kursor atau klik kartu untuk meluruskan &amp; memekarkan susunan kartu riset.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Artefak Riset Empathize"
              className="flex flex-wrap gap-2"
            >
              {[
                { id: "personas" as const, label: "User Persona (4)" },
                { id: "journey" as const, label: "User Journey Map" },
                { id: "competitive" as const, label: "Competitive Analysis" },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "bg-[#4A372C] text-white"
                        : "border border-[#EAE2D8] bg-[#FAF8F4]/85 text-[#57524C] hover:bg-[#F5EFE8] hover:text-[#2A211C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab 1: Bounce Cards User Persona (4) + Compact Active Detail Strip */}
          {activeTab === "personas" && (
            <div className="mt-5 space-y-4">
              <BounceCards
                items={personaBounceItems}
                onActiveChange={(_, idx) => setActivePersonaIdx(idx)}
              />

              <div className="glass-card grid gap-3 rounded-2xl p-4 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#7C5C49]">
                    Detail Aktif · {selectedPersona.role} ({selectedPersona.age})
                  </p>
                  <p className="mt-0.5 font-heading text-base font-extrabold text-[#2A211C]">
                    {selectedPersona.name}
                  </p>
                  <p className="text-xs text-[#6B6058]">
                    {selectedPersona.location} · {selectedPersona.interviewDate}
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#4A372C]">
                    Kebutuhan Utama
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#57524C]">
                    {selectedPersona.coreNeed}
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#B83B32]">
                    Hambatan Utama
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#57524C]">
                    {selectedPersona.painPoint}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Bounce Cards User Journey Map (4) */}
          {activeTab === "journey" && (
            <div className="mt-5 space-y-4">
              <BounceCards
                items={journeyBounceItems}
                onActiveChange={(_, idx) => setActivePersonaIdx(idx)}
              />

              <div className="glass-card flex flex-col items-start justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold text-[#2A211C]">
                    {selectedPersona.name} · {selectedPersona.role}
                  </p>
                  <p className="mt-0.5 text-xs text-[#57524C]">
                    {selectedPersona.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: selectedPersona.journeySrc,
                      title: `User Journey Map · ${selectedPersona.name} (${selectedPersona.role})`,
                      caption: "Pemetaan aktivitas, emosi, pain point, dan peluang solusi pada 5 tahapan pengalaman pengguna.",
                    })
                  }
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#4A372C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2A211C]"
                >
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  <span>Perbesar Peta {selectedPersona.name.split(" ")[0]}</span>
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: Bounce Cards Competitive Analysis (3) */}
          {activeTab === "competitive" && (
            <div className="mt-5 space-y-4">
              <BounceCards
                items={competitiveBounceItems}
                onActiveChange={(_, idx) => setActiveCompIdx(idx)}
              />

              <div className="glass-card flex flex-col items-start justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold text-[#2A211C]">
                    {selectedComp.name} ({selectedComp.rating}) · Celah untuk ResepKu
                  </p>
                  <p className="mt-0.5 text-xs text-[#57524C]">{selectedComp.gap}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: "/artifacts/competitive-analysis.png",
                      title: "Competitive Analysis · Cookpad, Yummy App & Dapur Umamy",
                      caption: "Evaluasi produk, layanan, harga, kualitas, keunggulan, kelemahan, dan rating Google Play.",
                    })
                  }
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#4A372C] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2A211C]"
                >
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  <span>Lihat Tabel Lengkap (Figma)</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Key Insights (Affinity Mapping) with Layered Warm Coffee Background */}
        <div className="relative overflow-hidden rounded-[32px] border border-[#5C4537]/50 bg-gradient-to-br from-[#3A2B22] via-[#46342A] to-[#2B201A] p-6 shadow-[0_28px_68px_-28px_rgba(42,33,28,0.45)] sm:p-8">
          {/* Subtle Affinity Board Dot-Grid Texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(rgba(223, 176, 132, 0.34) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          {/* Warm Caramel & Latte Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-[#DFB084]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 size-80 rounded-full bg-[#A97C5D]/20 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[#DFB084]/30 bg-[#DFB084]/15 text-[#F2CBA4] backdrop-blur-md">
                <ClipboardList className="size-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                  Temuan &amp; Wawasan Utama (Affinity Mapping)
                </h3>
                <p className="mt-0.5 text-xs text-[#DFD1C3] sm:text-sm">
                  Sintesis pola hambatan dari wawancara 4 responden menjadi 4 fokus solusi utama.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {EMPATHIZE_INSIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/14 bg-white/[0.08] p-4 backdrop-blur-md transition-colors hover:border-[#DFB084]/45 hover:bg-white/[0.12] sm:p-5"
                >
                  <span className="inline-flex items-center rounded-full border border-[#DFB084]/30 bg-[#DFB084]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#F2CBA4]">
                    Insight 0{idx + 1}
                  </span>
                  <h4 className="mt-2.5 font-heading text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E8DDD1]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
