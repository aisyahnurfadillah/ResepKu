import { ArrowUp } from "lucide-react";
import { PORTFOLIO_OWNER } from "../../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/80 bg-white/70 px-4 py-8 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-sm font-bold text-[#2A211C] sm:text-base">
            {PORTFOLIO_OWNER.name} · NIM {PORTFOLIO_OWNER.nim}
          </p>
          <p className="mt-0.5 text-xs text-[#6B6058]">
            ResepKu UI/UX Portfolio · {PORTFOLIO_OWNER.email} · GitHub @{PORTFOLIO_OWNER.githubHandle} ·{" "}
            {PORTFOLIO_OWNER.instagramHandle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#empathize"
            className="text-xs font-semibold text-[#57524C] hover:text-[#2A211C]"
          >
            Empathize
          </a>
          <a href="#define" className="text-xs font-semibold text-[#57524C] hover:text-[#2A211C]">
            Define
          </a>
          <a href="#ideate" className="text-xs font-semibold text-[#57524C] hover:text-[#2A211C]">
            Ideate
          </a>
          <a
            href="#prototype"
            className="text-xs font-semibold text-[#57524C] hover:text-[#2A211C]"
          >
            Prototype
          </a>
          <a href="#test" className="text-xs font-semibold text-[#57524C] hover:text-[#2A211C]">
            Test
          </a>
          <a
            href="#hero"
            aria-label="Kembali ke atas"
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#F5EFE8] text-[#4A372C] hover:bg-[#EAE2D8]"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
