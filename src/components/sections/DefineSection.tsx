import { CheckCircle2, Layers } from "lucide-react";
import {
  DEFINE_HMW,
  DEFINE_PRIORITIES,
  PRIORITIZATION_QUADRANTS,
} from "../../data/portfolio";

export function DefineSection() {
  return (
    <section id="define" className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-6">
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

        {/* Ringkas: Matriks Prioritas Ide (Prioritization Matrix) */}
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

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {PRIORITIZATION_QUADRANTS.map((quad) => (
              <div
                key={quad.id}
                className="glass-card min-w-0 rounded-2xl p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-0.5 text-xs font-bold ${quad.badgeClass}`}
                  >
                    {quad.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#6B6058]">
                    {quad.subtitle}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {quad.items.map((idea) => (
                    <li
                      key={idea}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#2A211C]"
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
            ))}
          </div>
        </div>

        {/* Prioritas Masalah / Top Priorities */}
        <div className="glass-panel rounded-[28px] p-6 sm:p-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-heading text-xl font-bold text-[#2A211C]">
              Prioritas Solusi Utama (Top Priorities)
            </h3>
            <span className="text-xs font-semibold text-[#6B6058]">
              Fokus implementasi ResepKu
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {DEFINE_PRIORITIES.map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-[#4A372C]">
                  <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
                  <h4 className="font-heading text-base font-bold text-[#2A211C]">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
