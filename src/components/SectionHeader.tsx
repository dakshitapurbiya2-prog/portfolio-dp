interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 border-b border-border pb-6">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
        <span className="rounded border border-accent/30 bg-accent-soft px-2 py-0.5 text-accent">
          {index}
        </span>
        <span aria-hidden="true">/</span>
        <span>{label}</span>
      </div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
