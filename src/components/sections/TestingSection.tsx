import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  Laptop,
  Play,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import {
  PORTFOLIO_OWNER,
  TESTING_IMPROVEMENTS,
  TESTING_TASKS,
} from "../../data/portfolio";
import { DepthCarousel, type DepthCarouselPhoto } from "../ui/DepthCarousel";
import type { LightboxImage } from "../ui/ImageLightboxModal";
import { PixelBlast } from "../ui/PixelBlast";
import { ResepKuIcon } from "../ui/ResepKuLogo";

interface TestingSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

const TESTING_PHOTOS: DepthCarouselPhoto[] = [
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
    <section
      id="test"
      className="relative overflow-x-clip px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* React Bits Pixel Blast adapted for Warm Coffee light canvas */}
      <PixelBlast
        color="#B78F6E"
        accentColor="#5E4335"
        pixelSize={6}
        patternScale={3.1}
        patternDensity={0.64}
        speed={0.48}
        twinkle={0.3}
        edgeFade={0.22}
        opacity={0.42}
        enableRipples
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            5. Test &amp; Evaluasi
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57524C]">
            Pengujian dilakukan secara langsung terhadap alur prototipe ResepKu untuk memastikan urutan navigasi, keterbacaan komponen, dan kelengkapan konten berjalan mulus.
          </p>
        </div>

        {/* Top row: Depth Carousel Photos (Left) + Polished Task Evaluation Table (Right) */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Dokumentasi Usability Testing dengan 3D Depth Carousel */}
          <div className="glass-panel flex min-w-0 flex-col rounded-[28px] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#2A211C]">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-[#F5EFE8] text-[#4A372C]">
                    <Laptop className="size-4" aria-hidden="true" />
                  </span>
                  <span>Dokumentasi Usability Testing</span>
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#6B6058]">
                Geser kartu atau klik panah untuk berganti sesi foto, lalu klik foto depan untuk memperbesar.
              </p>
            </div>

            <div className="mt-4 flex flex-1 flex-col">
              <DepthCarousel
                items={TESTING_PHOTOS}
                cardWidth={286}
                cardHeight={402}
                spread={78}
                onZoomActive={(photo) =>
                  onZoomImage({
                    src: photo.src,
                    title: photo.title,
                    caption: photo.caption,
                  })
                }
              />
            </div>
          </div>

          {/* Skenario Task Pengujian Prototipe (Polished Editorial Table) */}
          <div className="glass-panel flex min-w-0 flex-col justify-between rounded-[28px] p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-xl bg-[#F5EFE8] text-[#4A372C]">
                      <ClipboardCheck className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-[#2A211C] sm:text-xl">
                      Skenario Task Pengujian Prototipe
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs text-[#6B6058] sm:text-sm">
                    Metode: Task-based Walkthrough &amp; Observasi Langsung (Figma Prototype)
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#4A372C] px-3.5 py-1.5 text-xs font-bold text-[#F2CBA4] shadow-xs">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  <span>{TESTING_TASKS.length}/{TESTING_TASKS.length} Skenario Lolos</span>
                </span>
              </div>

              {/* Mobile reflowed task cards (< sm) */}
              <div className="mt-5 space-y-3 sm:hidden">
                {TESTING_TASKS.map((row, idx) => (
                  <div
                    key={row.task}
                    className="rounded-2xl border border-[#E5DACD] bg-white/88 p-4 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#4A372C] text-[11px] font-bold text-white">
                          0{idx + 1}
                        </span>
                        <p className="font-heading text-sm font-bold text-[#2A211C]">
                          {row.task}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#57524C]">
                      {row.goal}
                    </p>
                    <div className="mt-3">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4E3D2] bg-[#EFF6EE] px-3 py-1 text-xs font-semibold text-[#2E5A34]">
                        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{row.result}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Polished Desktop / Tablet Table (sm+) */}
              <div className="mt-5 hidden overflow-hidden rounded-2xl border border-[#E5DACD] bg-white/88 shadow-[0_10px_28px_-18px_rgba(42,33,28,0.18)] backdrop-blur-md sm:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E5DACD] bg-[#F6F0E8]/95 text-[11px] font-bold uppercase tracking-wider text-[#6E5241]">
                      <th scope="col" className="w-12 py-3.5 pl-4 pr-2 text-center">
                        No
                      </th>
                      <th scope="col" className="w-[24%] px-2.5 py-3.5">
                        Task
                      </th>
                      <th scope="col" className="px-2.5 py-3.5">
                        Tujuan Skenario
                      </th>
                      <th scope="col" className="w-px whitespace-nowrap py-3.5 pl-2.5 pr-4 text-right">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE7DC] text-sm">
                    {TESTING_TASKS.map((row, idx) => (
                      <tr
                        key={row.task}
                        className="align-top transition-colors hover:bg-[#FAF6F0]/90"
                      >
                        <td className="py-4 pl-4 pr-2 text-center">
                          <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#F3EAE0] font-heading text-xs font-bold tabular-nums text-[#4A372C]">
                            0{idx + 1}
                          </span>
                        </td>
                        <td className="px-2.5 py-4 font-heading text-[13px] font-bold leading-snug text-[#2A211C]">
                          {row.task}
                        </td>
                        <td className="px-2.5 py-4 text-[12.5px] leading-relaxed text-[#57524C]">
                          {row.goal}
                        </td>
                        <td className="w-px whitespace-nowrap py-4 pl-2.5 pr-4 text-right">
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D4E3D2] bg-[#EFF6EE] px-2.5 py-1 text-[11.5px] font-semibold text-[#2E5A34]">
                            <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                            <span>{row.result}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EAE2D8] bg-[#FAF7F2]/85 px-4 py-3 text-xs text-[#6B6058]">
              <span>Seluruh skenario inti diuji langsung bersama responden pada prototipe Figma.</span>
              <span className="font-semibold text-[#4A372C]">Tingkat keberhasilan 100%</span>
            </div>
          </div>
        </div>

        {/* Hasil & Perbaikan (Before -> After) */}
        <div className="glass-panel rounded-[30px] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#4A372C] text-[#F2CBA4] shadow-xs">
                  <RefreshCw className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl font-extrabold text-[#2A211C] sm:text-2xl">
                  Hasil &amp; Perbaikan Iterasi (Before &amp; After)
                </h3>
              </div>
              <p className="mt-1.5 text-xs text-[#6B6058] sm:text-sm">
                Perbandingan langsung antara kendala awal pada prototipe dan penyempurnaan setelah evaluasi bersama pengguna.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full border border-[#E5DACD] bg-[#FAF6F0] px-3.5 py-1.5 text-xs font-bold text-[#4A372C]">
              3 Peningkatan Utama
            </span>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TESTING_IMPROVEMENTS.map((item, idx) => {
              const TopicIcon =
                idx === 0 ? ShieldCheck : idx === 1 ? SlidersHorizontal : ImageIcon;
              return (
                <div
                  key={item.topic}
                  className="group flex flex-col rounded-[24px] border border-[#E6DACB] bg-white/90 p-5 shadow-[0_14px_34px_-22px_rgba(42,33,28,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#DFB084] hover:shadow-[0_22px_46px_-22px_rgba(74,55,44,0.28)]"
                >
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#F5EFE8] text-[#4A372C] transition-colors group-hover:bg-[#4A372C] group-hover:text-[#F2CBA4]">
                        <TopicIcon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-[#7C5C49]">
                        Iterasi 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  <h4 className="mt-3 font-heading text-base font-extrabold leading-snug text-[#2A211C]">
                    {item.topic}
                  </h4>

                  {/* Before Panel */}
                  <div className="mt-4 flex-1 rounded-2xl border border-[#F0D7D3] bg-[#FDF6F5] p-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B83B32]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A32E26]">
                      <AlertCircle className="size-3" aria-hidden="true" />
                      Before
                    </span>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#5E4A47]">
                      {item.before}
                    </p>
                  </div>

                  {/* Visual Transformation Connector */}
                  <div className="relative z-10 -my-2.5 flex justify-center">
                    <span
                      aria-hidden="true"
                      className="flex size-7 items-center justify-center rounded-full border border-[#E5DACD] bg-white text-[#4A372C] shadow-xs"
                    >
                      <ArrowDown className="size-3.5" />
                    </span>
                  </div>

                  {/* After Panel */}
                  <div className="flex-1 rounded-2xl border border-[#D4E3D2] bg-[#F2F8F1] p-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#2E5A34]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#26502C]">
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                      After
                    </span>
                    <p className="mt-2 text-[13px] font-medium leading-relaxed text-[#223525]">
                      {item.after}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing Showcase Banner (Layered Warm Coffee + Deliverable Highlights) */}
        <div
          className="relative overflow-hidden rounded-[32px] border border-[#DFB084]/30 p-6 text-white shadow-[0_28px_70px_-24px_rgba(42,33,28,0.48)] sm:p-9"
          style={{
            background:
              "radial-gradient(circle at 14% 18%, rgba(223, 176, 132, 0.28) 0%, transparent 46%), radial-gradient(circle at 88% 82%, rgba(241, 196, 174, 0.22) 0%, transparent 45%), linear-gradient(135deg, #271C16 0%, #443126 56%, #2C2019 100%)",
          }}
        >
          {/* Fine Warm Dot-Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(223, 176, 132, 0.36) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Left Message & Actions */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
                <ResepKuIcon size={22} />
                <span className="text-xs font-semibold text-[#F2CBA4]">
                  Ringkasan Akhir Prototipe ResepKu
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Siap Digunakan untuk Kebutuhan Masak Harian
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EADFD3] sm:text-base">
                Prototipe <strong className="text-white">ResepKu</strong> menyatukan pencarian resep sesuai alat dapur, perhitungan biaya dan takaran porsi otomatis, Mode Memasak ramah dapur, hingga fitur penulis lengkap dalam 31 layar yang konsisten beserta User Flow dan UI Kit resminya di Figma.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#prototype"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#2A211C] shadow-sm transition-colors hover:bg-[#F5EFE8]"
                >
                  <Play className="size-3.5 fill-current" aria-hidden="true" />
                  <span>Coba Prototype</span>
                </a>
                <a
                  href={PORTFOLIO_OWNER.figmaDesignUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <span>Lihat File Figma</span>
                  <ArrowUpRight className="size-4 text-[#DFB084]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right 2x2 Deliverable Glass Metric Cards */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { value: "31 Layar", label: "Desain Hi-Fi Terhubung" },
                { value: "4 Persona", label: "Riset & Journey Nyata" },
                { value: "14 Warna", label: "Sistem Desain & UI Kit" },
                { value: "100% Lolos", label: "4/4 Skenario Pengujian" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl border border-white/14 bg-white/[0.08] p-4 backdrop-blur-md transition-colors hover:border-[#DFB084]/45 hover:bg-white/[0.12]"
                >
                  <p className="font-heading text-lg font-extrabold text-[#F5D3AE] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#E4D7C8]">
                    {stat.label}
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
