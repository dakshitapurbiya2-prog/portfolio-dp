interface ArchitecturalDividerProps {
  items: string[];
}

export function ArchitecturalDivider({ items }: ArchitecturalDividerProps) {
  const sequence = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b border-border bg-surface/60 py-3.5 select-none"
    >
      <div className="atelier-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
        {sequence.map((label, idx) => (
          <span key={`${label}-${idx}`} className="inline-flex items-center gap-8">
            <span className={idx % 2 === 0 ? 'text-ink-secondary' : 'text-bronze'}>
              {label}
            </span>
            <span className="inline-block h-1.5 w-1.5 rotate-45 border border-bronze/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
