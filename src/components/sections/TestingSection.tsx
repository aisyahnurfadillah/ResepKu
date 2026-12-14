import { CheckCircle2, Laptop, Maximize2 } from "lucide-react";
import { TESTING_IMPROVEMENTS, TESTING_TASKS } from "../../data/portfolio";
import type { LightboxImage } from "../ui/ImageLightboxModal";

interface TestingSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

const TESTING_PHOTOS = [
  {
    src: "/testing/testing-1.jpg",
    title: "Sesi Pengujian 1: Navigasi & Eksplorasi Beranda",
    caption: "Dokumentasi uji coba langsung prototipe ResepKu pada perangkat laptop.",
    w: 576,
    h: 1024,
  },
  {
    src: "/testing/testing-2.jpg",
    title: "Sesi Pengujian 2: Evaluasi Tampilan & Respons Pengguna",
    caption: "Tangkapan sesi pengujian prototipe interaktif ResepKu.",
    w: 576,
    h: 1024,
  },
];

export function TestingSection({ onZoomImage }: TestingSectionProps) {
  return (
    <section id="test" className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            5. Test &amp; Evaluasi
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57524C]">
            Pengujian dilakukan secara langsung terhadap alur prototipe ResepKu untuk memastikan urutan navigasi, keterbacaan komponen, dan kelengkapan konten berjalan mulus.
          </p>
        </div>

        {/* Top row matching Gonceng Test: Photos Left + Metode & Task Table Right */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* 2 Real Testing Photos uploaded by user */}
          <div className="glass-panel min-w-0 rounded-[28px] p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#2A211C]">
              <Laptop className="size-4 text-[#4A372C]" aria-hidden="true" />
              <span>Dokumentasi Usability Testing</span>
            </div>
            <p className="mt-1 text-xs text-[#6B6058]">
              Klik foto untuk melihat detail sesi pengujian prototipe ResepKu di laptop.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {TESTING_PHOTOS.map((photo) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: photo.src,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#EAE2D8] bg-[#FAF8F4] text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    width={photo.w}
                    height={photo.h}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-white/90 text-[#2A211C] shadow-sm"
                  >
                    <Maximize2 className="size-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Metode & Hasil Task Pengujian */}
          <div className="glass-panel flex min-w-0 flex-col justify-between rounded-[28px] p-6 sm:p-7 lg:col-span-7">
            <div>
              <h3 className="font-heading text-lg font-bold text-[#2A211C] sm:text-xl">
                Skenario Task Pengujian Prototipe
              </h3>
              <p className="mt-1 text-sm text-[#57524C]">
                Metode: Task-based Walkthrough &amp; Observasi Langsung (Figma Prototype)
              </p>

              {/* Mobile reflowed task list (< sm) */}
              <div className="mt-5 space-y-3 sm:hidden">
                {TESTING_TASKS.map((row) => (
                  <div
                    key={row.task}
                    className="rounded-2xl border border-[#EAE2D8] bg-[#FAF8F4] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-heading text-sm font-bold text-[#2A211C]">{row.task}</p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-2.5 py-1 text-xs font-semibold text-[#4A372C]">
                        <CheckCircle2 className="size-3.5" aria-hidden="true" />
                        {row.result}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57524C]">{row.goal}</p>
                  </div>
                ))}
              </div>

              {/* Desktop / Tablet table (sm+) */}
              <div className="mt-5 hidden overflow-x-auto sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EAE2D8] text-xs uppercase text-[#6B6058]">
                      <th className="py-2.5 pr-4 font-semibold">Task</th>
                      <th className="py-2.5 pr-4 font-semibold">Tujuan Skenario</th>
                      <th className="py-2.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE2D8]">
                    {TESTING_TASKS.map((row) => (
                      <tr key={row.task}>
                        <td className="py-3 pr-4 font-semibold text-[#2A211C]">
                          {row.task}
                        </td>
                        <td className="py-3 pr-4 text-[#57524C]">{row.goal}</td>
                        <td className="py-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-3 py-1 text-xs font-semibold text-[#4A372C]">
                            <CheckCircle2 className="size-3.5" aria-hidden="true" />
                            {row.result}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Hasil & Perbaikan (Before -> After) */}
        <div className="glass-panel rounded-[28px] p-6 sm:p-8">
          <h3 className="font-heading text-xl font-bold text-[#2A211C]">
            Hasil &amp; Perbaikan Iterasi (Before dan After)
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {TESTING_IMPROVEMENTS.map((item) => (
              <div
                key={item.topic}
                className="glass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <h4 className="font-heading text-base font-bold text-[#2A211C]">
                    {item.topic}
                  </h4>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[#B83B32]">
                    Before
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#57524C]">
                    {item.before}
                  </p>
                </div>
                <div className="mt-4 border-t border-[#EAE2D8] pt-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#4A372C]">
                    After
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#2A211C]">
                    {item.after}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Summary Block (Dark Frosted Glass) */}
        <div
          className="relative overflow-hidden rounded-[28px] border border-[#DFB084]/25 p-7 text-white shadow-[0_24px_60px_-20px_rgba(42,33,28,0.4)] sm:p-9"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(223, 176, 132, 0.28) 0%, transparent 48%), radial-gradient(circle at 86% 80%, rgba(241, 196, 174, 0.24) 0%, transparent 45%), linear-gradient(135deg, #2D201A 0%, #4A372C 60%, #31231C 100%)",
          }}
        >
          <div className="glass-dark relative z-10 rounded-2xl p-5 sm:p-6">
            <h3 className="font-heading text-2xl font-bold text-white">
              Siap Digunakan untuk Kebutuhan Masak Harian
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-white/90 sm:text-base">
              Prototipe <strong>ResepKu</strong> menyatukan pencarian resep sesuai alat dapur, perhitungan biaya dan takaran porsi otomatis, Mode Memasak ramah dapur, hingga fitur penulis lengkap dalam 31 layar yang konsisten beserta User Flow dan UI Kit resminya di Figma.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
