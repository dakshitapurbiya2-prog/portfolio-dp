import { useState } from 'react';
import { ScanEye } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface BlueprintLensCoverProps {
  project: ProjectItem;
  onOpenSandbox: () => void;
}

/**
 * Gallery cover plate featuring an optical cursor-driven X-Ray Blueprint Lens
 * that reveals the system's vector AI schematic directly beneath the artwork.
 */
export function BlueprintLensCover({
  project,
  onOpenSandbox,
}: BlueprintLensCoverProps) {
  const [lensPos, setLensPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [xrayLocked, setXrayLocked] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLensPos({ x: xPct, y: yPct, active: true });
  };

  const clipStyle = xrayLocked
    ? 'circle(120% at 50% 50%)'
    : lensPos.active
      ? `circle(104px at ${lensPos.x}% ${lensPos.y}%)`
      : 'circle(0px at 50% 50%)';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setLensPos((prev) => ({ ...prev, active: false }))}
      className="group relative overflow-hidden border border-border bg-[#070A10] select-none"
    >
      {/* Editorial Artwork Layer */}
      <img
        src={project.coverImage}
        alt={project.coverAlt}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015] sm:aspect-[16/7.4]"
      />

      {/* Hidden X-Ray Architectural Blueprint Schematic Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070C14]/95 transition-[clip-path] duration-150 ease-out"
        style={{ clipPath: clipStyle }}
      >
        {/* Precision CAD Grid */}
        <svg viewBox="0 0 800 370" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`cad-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6E8FA6" strokeOpacity="0.2" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="800" height="370" fill={`url(#cad-${project.id})`} />

          {/* Architectural Cusped Wireframe Overlay */}
          <path
            d="M120 330V155C120 105 180 65 250 48L400 22L550 48C620 65 680 105 680 155V330"
            fill="none"
            stroke="#C8A27A"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="5 4"
          />

          {/* Live System Pipeline Schematic Nodes inside Blueprint */}
          {project.architecture.nodes.map((node, idx) => {
            const x = 95 + idx * 170;
            return (
              <g key={node.label}>
                {idx < project.architecture.nodes.length - 1 ? (
                  <line
                    x1={x + 125}
                    y1={175}
                    x2={x + 170}
                    y2={175}
                    stroke="#C8A27A"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                ) : null}
                <rect
                  x={x}
                  y={135}
                  width={125}
                  height={80}
                  fill="#0B111C"
                  stroke="#C8A27A"
                  strokeOpacity="0.8"
                  strokeWidth="1"
                />
                <text
                  x={x + 10}
                  y={155}
                  fill="#C8A27A"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  STAGE 0{idx + 1}
                </text>
                <text
                  x={x + 10}
                  y={176}
                  fill="#F4EFE6"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                >
                  {node.label.slice(0, 16)}
                </text>
                <text
                  x={x + 10}
                  y={195}
                  fill="#6E8FA6"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8.5"
                >
                  {node.sublabel.slice(0, 18)}
                </text>
              </g>
            );
          })}

          <text
            x="28"
            y="34"
            fill="#6E8FA6"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            letterSpacing="2"
          >
            BLUEPRINT X-RAY // {project.title.toUpperCase()} PIPELINE
          </text>
        </svg>
      </div>

      {/* Optical Lens Perimeter Ring Following Pointer */}
      {lensPos.active && !xrayLocked ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[208px] w-[208px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#DEC09A]/80 shadow-[0_0_25px_rgba(200,162,122,0.3)]"
          style={{ left: `${lensPos.x}%`, top: `${lensPos.y}%` }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-[#DEC09A]" />
          <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-[#DEC09A]" />
          <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[#DEC09A]" />
          <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-[#DEC09A]" />
        </div>
      ) : null}

      {/* Vignette Scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A10]/90 via-transparent to-[#070A10]/35" />

      {/* Top Interactive Lens Control */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 sm:p-5">
        <span className="hidden border border-[#C8A27A]/35 bg-[#090C12]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4CEC4] backdrop-blur-sm sm:inline-block">
          Hover artwork for Blueprint X-Ray
        </span>

        <button
          type="button"
          onClick={() => setXrayLocked((prev) => !prev)}
          aria-pressed={xrayLocked}
          className={`ml-auto inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm transition-colors ${
            xrayLocked
              ? 'border-[#DEC09A] bg-[#C8A27A] text-[#090C12] font-semibold'
              : 'border-[#C8A27A]/45 bg-[#090C12]/80 text-[#F4EFE6] hover:border-[#DEC09A]'
          }`}
        >
          <ScanEye className="h-3.5 w-3.5" />
          <span>{xrayLocked ? 'Exit X-Ray' : 'Blueprint X-Ray'}</span>
        </button>
      </div>

      {/* Bottom Editorial Title & Sandbox Trigger */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-4 sm:p-7">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8A27A]">
            {project.theme ? `Theme: ${project.theme}` : project.context}
          </div>
          <h3 className="mt-1 font-serif text-3xl font-medium text-[#F4EFE6] sm:text-4xl">
            {project.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onOpenSandbox}
          className="pointer-events-auto border border-[#C8A27A]/70 bg-[#090C12]/85 px-4 py-2 font-mono text-xs text-[#F4EFE6] backdrop-blur-sm transition-colors hover:bg-[#C8A27A] hover:text-[#090C12]"
        >
          Launch Interactive Sandbox →
        </button>
      </div>
    </div>
  );
}
