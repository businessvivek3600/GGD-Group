interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  image?: string;
}

export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  image = "/images/ggd-residence-dusk.jpg",
}: PageHeaderProps) {
  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 bg-[#141517] text-white overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-32"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141517] via-[#141517]/72 to-[#141517]/55" />
      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-[#D89A3C]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5AC4E]">
            {eyebrow}
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.03] max-w-4xl">
          {title}{" "}
          {accent && (
            <span className="font-editorial italic font-normal text-[#E5AC4E]">
              {accent}
            </span>
          )}
        </h1>
        {description && (
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed font-light">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
