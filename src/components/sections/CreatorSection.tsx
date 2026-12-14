import { Mail, Maximize2 } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_OWNER } from "../../data/portfolio";
import type { LightboxImage } from "../ui/ImageLightboxModal";
import { LogoLoop, type LogoLoopItem } from "../ui/LogoLoop";
import { ResepKuIcon } from "../ui/ResepKuLogo";

interface CreatorSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

const CREATOR_LOGOS: LogoLoopItem[] = [
  {
    id: "resepku",
    label: "ResepKu",
    node: <ResepKuIcon size={38} className="rounded-xl shadow-xs" />,
  },
  {
    id: "figma",
    label: "Figma",
    href: PORTFOLIO_OWNER.figmaDesignUrl,
    node: (
      <svg viewBox="0 0 24 24" className="size-9" aria-hidden="true">
        <path fill="#F24E1E" d="M8.5 2h3.5v7H8.5a3.5 3.5 0 0 1 0-7Z" />
        <path fill="#FF7262" d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" />
        <path fill="#A259FF" d="M8.5 9H12v7H8.5a3.5 3.5 0 0 1 0-7Z" />
        <path fill="#1ABCFE" d="M15.5 9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" />
        <path fill="#0ACF83" d="M8.5 16H12v3.5a3.5 3.5 0 1 1-3.5-3.5Z" />
      </svg>
    ),
  },
  {
    id: "figjam",
    label: "FigJam",
    href: PORTFOLIO_OWNER.figmaDesignUrl,
    node: (
      <svg
        viewBox="0 0 24 24"
        className="size-9 text-[#7C5C49]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="8" height="8" rx="2.2" />
        <rect x="13" y="13" width="8" height="8" rx="2.2" />
        <path d="M11 7h4a2 2 0 0 1 2 2v4" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    href: PORTFOLIO_OWNER.githubUrl,
    node: (
      <svg viewBox="0 0 24 24" className="size-9 text-[#2A211C]" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    href: PORTFOLIO_OWNER.instagramUrl,
    node: (
      <svg
        viewBox="0 0 24 24"
        className="size-9 text-[#4A372C]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${PORTFOLIO_OWNER.email}`,
    node: <Mail className="size-9 text-[#7C5C49]" strokeWidth={1.8} aria-hidden="true" />,
  },
];

export function CreatorSection({ onZoomImage }: CreatorSectionProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });
  };

  return (
    <section id="creator" className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="glass-panel relative overflow-hidden rounded-[34px] p-6 sm:p-10">
          {/* Subtle Warm Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[#DFB084]/22 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[#F1C4AE]/22 blur-3xl"
          />

          <div className="relative z-10 grid gap-8 md:grid-cols-12 md:items-center">
            {/* Left: Crisp 3D Tilted Glass Portrait Card */}
            <div className="flex justify-center md:col-span-5" style={{ perspective: "1000px" }}>
              <div
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                style={{
                  transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.active ? 1.02 : 1})`,
                  transformStyle: "preserve-3d",
                }}
                className="group relative aspect-[4/5] w-full max-w-[272px] overflow-hidden rounded-[28px] border border-white/85 bg-[#FAF6F0] shadow-[0_28px_60px_-22px_rgba(42,33,28,0.34)] ring-4 ring-[#EAE2D8]/70 transition-transform duration-200 ease-out"
              >
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: PORTFOLIO_OWNER.creatorPhoto,
                      title: `${PORTFOLIO_OWNER.name} · NIM ${PORTFOLIO_OWNER.nim}`,
                      caption: "Perancang UI/UX aplikasi mobile ResepKu",
                    })
                  }
                  aria-label={`Perbesar foto profil ${PORTFOLIO_OWNER.name}`}
                  className="block size-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5C49]"
                >
                  <img
                    src={PORTFOLIO_OWNER.creatorPhoto}
                    alt={`Foto profil ${PORTFOLIO_OWNER.name}`}
                    width={682}
                    height={1024}
                    className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                {/* Soft Specular Glass Sheen Following Cursor */}
                <div
                  aria-hidden="true"
                  style={{
                    opacity: tilt.active ? 0.72 : 0.25,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 251, 245, 0.42) 0%, rgba(223, 176, 132, 0.14) 36%, transparent 68%)`,
                  }}
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                />

                {/* Soft Bottom Gradient for Legible Floating Tag */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#241B16]/55 via-[#241B16]/15 to-transparent"
                />

                {/* Top-right Zoom Affordance */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/55 bg-[#2A211C]/65 text-white shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
                >
                  <Maximize2 className="size-4" />
                </span>

                {/* Bottom Frosted Identity Strip */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/30 bg-[#2A211C]/58 px-3.5 py-2 text-white backdrop-blur-md">
                  <span className="text-[11px] font-bold tracking-tight">
                    {PORTFOLIO_OWNER.name}
                  </span>
                  <span className="text-[10px] font-semibold tabular-nums text-[#F2CBA4]">
                    {PORTFOLIO_OWNER.nim}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Clean Editorial Creator Bio (Duplicate Link Buttons Removed) */}
            <div className="text-center md:col-span-7 md:text-left">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#2A211C] sm:text-4xl">
                {PORTFOLIO_OWNER.name}
              </h2>
              <p className="mt-1.5 text-sm font-bold tabular-nums text-[#7C5C49] sm:text-base">
                NIM {PORTFOLIO_OWNER.nim}
              </p>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#57524C] sm:text-base md:mx-0">
                Perancang konsep, alur interaksi, sistem desain, dan prototipe aplikasi mobile{" "}
                <strong className="text-[#2A211C]">ResepKu</strong> di Figma.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                {[
                  "UI/UX Research",
                  "User Flow & IA",
                  "Design System",
                  "Interactive Prototype",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E5DACD] bg-[#FAF6F0]/90 px-3.5 py-1.5 text-xs font-semibold text-[#4A372C]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* React Bits Logo Loop Marquee Strip */}
          <div className="relative z-10 mt-8 border-t border-[#EAE2D8]/90 pt-6">
            <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-wider text-[#7C5C49]">
              Tools, Brand &amp; Tautan Portofolio
            </p>
            <LogoLoop
              logos={CREATOR_LOGOS}
              speed={74}
              gap={48}
              hoverSpeed={0}
              fadeOutWidth={0.14}
              scaleOnHover
              ariaLabel="Logo tools dan tautan Aisyah Nur Fadillah"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
