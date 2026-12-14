import { ArrowUpRight, Mail, Maximize2 } from "lucide-react";
import { PORTFOLIO_OWNER } from "../../data/portfolio";
import type { LightboxImage } from "../ui/ImageLightboxModal";

interface CreatorSectionProps {
  onZoomImage: (item: LightboxImage) => void;
}

export function CreatorSection({ onZoomImage }: CreatorSectionProps) {
  return (
    <section id="creator" className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="glass-panel rounded-[32px] p-8 text-center sm:p-12">
          <div className="mx-auto flex justify-center">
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
              className="group relative size-24 overflow-hidden rounded-full border-4 border-[#4A372C] bg-[#FAF8F4] shadow-md transition-transform hover:scale-105"
            >
              <img
                src={PORTFOLIO_OWNER.creatorPhoto}
                alt={`Foto ${PORTFOLIO_OWNER.name}`}
                width={682}
                height={1024}
                className="size-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 flex size-6 items-center justify-center rounded-full bg-white/95 text-[#2A211C] shadow-xs opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Maximize2 className="size-3" />
              </span>
            </button>
          </div>

          <h2 className="mt-5 font-heading text-2xl font-extrabold text-[#2A211C] sm:text-3xl">
            {PORTFOLIO_OWNER.name}
          </h2>
          <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#7C5C49] sm:text-base">
            NIM {PORTFOLIO_OWNER.nim}
          </p>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#57524C] sm:text-base">
            Perancang konsep, alur interaksi, sistem desain, dan prototipe aplikasi mobile <strong>ResepKu</strong> di Figma.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PORTFOLIO_OWNER.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2A211C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4A372C]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 text-[#DFB084]"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <span>GitHub: @{PORTFOLIO_OWNER.githubHandle}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_OWNER.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#EAE2D8] bg-[#FAF8F4] px-5 text-sm font-semibold text-[#2A211C] transition-colors hover:bg-[#F5EFE8]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 text-[#4A372C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{PORTFOLIO_OWNER.instagramHandle}</span>
              <ArrowUpRight className="size-4 text-[#7C5C49]" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_OWNER.figmaDesignUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#EAE2D8] bg-white px-5 text-sm font-semibold text-[#4A372C] transition-colors hover:bg-[#F5EFE8]"
            >
              <span>File Figma ResepKu</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#EAE2D8] bg-white px-5 text-sm font-semibold text-[#57524C] transition-colors hover:bg-[#F5EFE8]"
            >
              <Mail className="size-4 text-[#7C5C49]" aria-hidden="true" />
              <span>{PORTFOLIO_OWNER.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
