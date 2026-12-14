interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignClasses = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClasses}`}>
      <span className="inline-flex items-center rounded-full border border-[#E58B51]/30 bg-[#F0E6DA]/80 px-3.5 py-1 text-xs font-semibold text-[#9B4D1D]">
        {eyebrow}
      </span>
      <h2 className="font-heading text-3xl font-bold leading-tight text-[#302B27] text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#302B27]/75 text-pretty sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
