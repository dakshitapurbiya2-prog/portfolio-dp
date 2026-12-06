interface AtelierMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AtelierMonogram({ size = 'md', className = '' }: AtelierMonogramProps) {
  const dimensions =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-14 w-14' : 'h-10 w-10';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="8"
        className="fill-surface stroke-border transition-colors duration-300 group-hover:stroke-bronze/70"
        strokeWidth="1"
      />
      {/* Subtle heritage-modern cusped arch frame */}
      <path
        d="M10 35V19C10 13.5 14.5 9.8 22 7.5C29.5 9.8 34 13.5 34 19V35"
        className="stroke-bronze transition-colors duration-300 group-hover:stroke-bronze-light"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M13.5 35V20.5C13.5 16.2 17 13.2 22 11.4C27 13.2 30.5 16.2 30.5 20.5V35"
        className="stroke-steel/50"
        strokeWidth="0.75"
      />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        className="fill-ink font-serif text-[12px] font-semibold tracking-[0.08em]"
      >
        DP
      </text>
    </svg>
  );
}
