export function GlassBackdrop({ variant = "warm" }: { variant?: "warm" | "intense" }) {
  const intense = variant === "intense";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural grid so glass blur & edge refraction read clearly */}
      <div className="glass-bg-grid absolute inset-0 opacity-85" />

      {/* Luminous wide atmospheric aurora gradient sweeps */}
      <div
        className={`absolute -left-40 -top-32 size-[620px] rounded-full bg-gradient-to-br from-[#FFE4CC] via-[#F5B98E] to-[#E58B51] blur-3xl ${
          intense ? "opacity-65" : "opacity-45"
        }`}
      />
      <div
        className={`absolute -right-32 -top-12 size-[580px] rounded-full bg-gradient-to-bl from-[#C2410C]/85 via-[#E58B51] to-[#F5B98E] blur-3xl ${
          intense ? "opacity-60" : "opacity-40"
        }`}
      />
      <div className="absolute -bottom-36 left-[20%] size-[480px] rounded-full bg-gradient-to-tr from-[#E58B51]/75 via-[#F5B98E] to-[#FAF8F4] opacity-55 blur-3xl" />

      {/* Sculpted glossy 3D spheres sitting directly behind glass panes */}
      <div className="absolute left-[4%] top-[14%] size-44 rounded-full bg-gradient-to-br from-[#FFF0DF] via-[#E58B51] to-[#9B2F00] opacity-80 shadow-[inset_-14px_-16px_28px_rgba(48,43,39,0.28),0_28px_64px_rgba(229,139,81,0.42)]" />
      <div className="absolute right-[6%] top-[22%] size-60 rounded-full bg-gradient-to-br from-[#F5B98E] via-[#E58B51] to-[#C2410C] opacity-75 shadow-[inset_-18px_-18px_36px_rgba(48,43,39,0.26),0_28px_72px_rgba(194,65,12,0.36)]" />
      <div className="absolute bottom-[8%] left-[44%] size-36 rounded-full bg-gradient-to-br from-[#59413A] via-[#302B27] to-[#E58B51] opacity-40 shadow-2xl" />

      {/* Translucent frosted orbital ring & glass arc */}
      <div className="absolute right-[14%] top-[8%] size-80 rounded-full border-[22px] border-white/45 opacity-85 shadow-[inset_0_0_24px_rgba(255,255,255,0.5)]" />
      <div className="absolute -bottom-24 right-[32%] size-64 rounded-full border-[14px] border-[#F5B98E]/40 opacity-70" />
    </div>
  );
}
