interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function SectionHeader({ title, subtitle, eyebrow }: SectionHeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-2.5 mb-2">
        <span
          aria-hidden="true"
          className="inline-block h-[3px] w-7 rounded-full bg-[#2563EB]"
        />
        {eyebrow && (
          <span className="text-[12.5px] font-semibold tracking-wide text-[#2563EB]">
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className="font-serif text-[1.7rem] sm:text-[1.95rem] font-semibold tracking-tight text-[#172554] leading-snug">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 text-[14.5px] text-[#64748B] leading-relaxed max-w-[64ch]">
          {subtitle}
        </p>
      )}
    </header>
  );
}
