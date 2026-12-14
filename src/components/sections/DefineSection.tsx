import { CheckCircle2, Layers } from "lucide-react";
import {
  DEFINE_HMW,
  DEFINE_PRIORITIES,
  PRIORITIZATION_QUADRANTS,
} from "../../data/portfolio";
import { CircularCarousel } from "../ui/CircularCarousel";
import { Threads } from "../ui/Threads";

export function DefineSection() {
  const matrixCarouselItems = PRIORITIZATION_QUADRANTS.map((quad) => ({
    id: quad.id,
    label: quad.label.split(" (")[0],
    content: (
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${quad.badgeClass}`}
          >
            {quad.label}
          </span>
          <span className="text-[11px] font-semibold text-[#7C5C49]">
            {quad.subtitle}
          </span>
        </div>

        <ul className="mt-4 space-y-2">
          {quad.items.map((idea) => (
            <li
              key={idea}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2A211C] sm:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#7C5C49]"
              />
              <span>{idea}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  const priorityCarouselItems = DEFINE_PRIORITIES.map((item, idx) => ({
    id: `priority-${idx + 1}`,
    label: `Prioritas 0${idx + 1}`,
    content: (
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#4A372C] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#DFB084]">
            Prioritas 0{idx + 1}
          </span>
          <CheckCircle2 className="size-5 shrink-0 text-[#4A372C]" aria-hidden="true" />
        </div>
        <h4 className="mt-3.5 font-heading text-lg font-extrabold text-[#2A211C]">
          {item.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
          {item.desc}
        </p>
      </div>
    ),
  }));

  return (
    <section
      id="define"
      className="relative overflow-x-clip px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* React Bits Threads background adapted for Warm Coffee light canvas */}
      <Threads
        color="#6E5241"
        accentColor="#C99A70"
        lineCount={56}
        thickness={1.35}
        amplitude={1.55}
        distance={0.44}
        waves={1.05}
        speed={0.55}
        split={0.04}
        fray={0.48}
        angle={20}
        taper={0.82}
        parting={0.35}
        opacity={0.5}
        enableMouseInteraction
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            2. Define
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57524C]">
            Merangkum temuan wawancara dan observasi menjadi Problem Statement, pertanyaan How Might We (HMW), serta pemetaan Matriks Prioritas Ide.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Problem Statement */}
          <div className="glass-panel min-w-0 rounded-[28px] p-6 sm:p-7 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B83B32]">
              Problem Statement
            </span>
            <h3 className="mt-2 font-heading text-xl font-extrabold text-[#2A211C] sm:text-2xl">
              Jarak antara resep online dan kondisi dapur nyata.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#57524C] sm:text-base">
              Baik mahasiswa kost dengan alat terbatas, pedagang kantin UMKM yang memasak puluhan porsi, ibu rumah tangga yang ikut rewang, maupun penulis resep mengalami hambatan serupa: resep digital masih statis pada 1 skala porsi, belum memuat estimasi modal, sulit dibaca saat tangan kotor, dan merepotkan saat mengunggah foto langkah.
            </p>
          </div>

          {/* How Might We */}
          <div className="glass-panel min-w-0 rounded-[28px] p-6 sm:p-7 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7C5C49]">
              How Might We (HMW)
            </span>
            <h3 className="mt-2 font-heading text-xl font-extrabold text-[#2A211C] sm:text-2xl">
              Peluang Perbaikan Pengalaman Pengguna
            </h3>
            <ul className="mt-4 space-y-3">
              {DEFINE_HMW.map((question, idx) => (
                <li
                  key={question}
                  className="glass-card flex items-start gap-3 rounded-2xl p-3.5"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#4A372C] font-heading text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-[#2A211C]">
                    {question}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Matriks Prioritas Ide (Prioritization Matrix) dengan Circular Carousel */}
        <div className="glass-panel rounded-[28px] p-6 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-[#4A372C]" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-[#2A211C] sm:text-xl">
                Matriks Prioritas Ide (Prioritization Matrix)
              </h3>
            </div>
            <span className="text-xs font-semibold text-[#6B6058]">
              Impact vs Effort · 4 Kuadran Prioritas
            </span>
          </div>

          <div className="mt-5">
            <CircularCarousel
              items={matrixCarouselItems}
              cardMaxWidth={540}
              stageHeightClass="h-[430px] sm:h-[360px]"
              ariaLabel="Matriks Prioritas Ide"
            />
          </div>
        </div>

        {/* Prioritas Solusi Utama (Top Priorities) dengan Circular Carousel */}
        <div className="glass-panel rounded-[28px] p-6 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-heading text-xl font-bold text-[#2A211C]">
              Prioritas Solusi Utama (Top Priorities)
            </h3>
            <span className="text-xs font-semibold text-[#6B6058]">
              Fokus implementasi ResepKu
            </span>
          </div>

          <div className="mt-5">
            <CircularCarousel
              items={priorityCarouselItems}
              cardMaxWidth={470}
              stageHeightClass="h-[250px] sm:h-[230px]"
              ariaLabel="Prioritas Solusi Utama"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
