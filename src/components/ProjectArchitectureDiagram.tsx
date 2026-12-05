import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProjectArchitectureNode } from '../data/portfolio';

interface ProjectArchitectureDiagramProps {
  nodes: ProjectArchitectureNode[];
}

export function ProjectArchitectureDiagram({ nodes }: ProjectArchitectureDiagramProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div
      className="rounded-xl border border-border bg-atelier/85 p-5"
      aria-label="Interactive system architecture pipeline"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <span>System Architecture Pipeline</span>
        <span className="text-bronze">Select a stage to inspect</span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-4">
        {nodes.map((node, index) => {
          const isSelected = index === activeIndex;
          return (
            <div key={node.label} className="relative flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isSelected}
                className={`flex-1 rounded-lg border px-3.5 py-3 text-left transition-colors ${
                  isSelected
                    ? 'border-bronze bg-bronze-soft'
                    : 'border-border bg-surface hover:border-bronze/50'
                }`}
              >
                <div
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-bronze' : 'text-muted'
                  }`}
                >
                  STAGE 0{index + 1}
                </div>
                <div className="mt-1 text-xs font-semibold text-ink">
                  {node.label}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-muted">
                  {node.sublabel}
                </div>
              </button>
              {index < nodes.length - 1 ? (
                <div
                  className="hidden items-center text-steel/60 sm:flex"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {activeNode ? (
        <div className="mt-3.5 flex items-start gap-3 rounded-lg border border-border bg-surface/90 px-4 py-3 text-xs">
          <span className="mt-0.5 shrink-0 font-mono text-[11px] text-bronze">
            [0{activeIndex + 1}]
          </span>
          <p className="leading-relaxed text-ink-secondary">{activeNode.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
