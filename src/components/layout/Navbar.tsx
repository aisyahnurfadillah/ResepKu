import { Menu, Play, X } from "lucide-react";
import { useState } from "react";
import { LiquidGlassSurface } from "../glass/LiquidGlassSurface";
import { ResepKuWordmark } from "../ui/ResepKuLogo";

const NAV_LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#empathize", label: "Empathize" },
  { href: "#define", label: "Define" },
  { href: "#ideate", label: "Ideate" },
  { href: "#prototype", label: "Prototype" },
  { href: "#test", label: "Test" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <LiquidGlassSurface
          as="header"
          ariaLabel="Navigasi utama"
          radius={999}
          depth={0.85}
          scale={16}
          mode="pill"
          tintClassName="bg-white/82"
          className="rounded-full border border-[#EAE2D8] shadow-[0_14px_36px_-14px_rgba(42,33,28,0.16)]"
          contentClassName="flex h-16 items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-7"
        >
          <a
            href="#hero"
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            aria-label="ResepKu Beranda"
          >
            <ResepKuWordmark iconSize={34} textClassName="text-lg sm:text-xl" />
          </a>

          <nav aria-label="Menu studi kasus" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-[#57524C] transition-colors hover:bg-[#F5EFE8] hover:text-[#2A211C]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#prototype"
              className="hidden h-11 items-center gap-2 rounded-full bg-[#4A372C] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2C221C] sm:inline-flex"
            >
              <Play className="size-3.5 fill-current text-[#DFB084]" aria-hidden="true" />
              <span>Coba Prototype</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="flex size-11 items-center justify-center rounded-full border border-[#EAE2D8] bg-[#F5EFE8] text-[#2A211C] lg:hidden"
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </LiquidGlassSurface>

        {mobileOpen && (
          <div className="mt-2.5 rounded-3xl border border-[#EAE2D8] bg-white p-3 shadow-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-2xl px-4 py-2.5 text-base font-semibold text-[#2A211C] transition-colors hover:bg-[#F5EFE8]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#prototype"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[#4A372C] px-4 py-3 text-base font-semibold text-white"
              >
                <Play className="size-4 fill-current text-[#DFB084]" aria-hidden="true" />
                <span>Coba Prototype</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
