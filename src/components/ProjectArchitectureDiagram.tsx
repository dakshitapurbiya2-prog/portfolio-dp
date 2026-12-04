import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProjectArchitectureNode } from '../data/portfolio';

interface ProjectArchitectureDiagramProps {
  nodes: ProjectArchitectureNode[];
  compact?: boolean;
}

export function ProjectArchitectureDiagram({
  nodes,
  compact = false,
}: ProjectArchitectureDiagramProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div
      className={`rounded-lg border border-border bg-paper/80 ${
        compact ? 'p-4' : 'p-5'
      }`}
      aria-label="Interactive system architecture pipeline"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>Interactive System Pipeline</span>
        <span className="text-accent">Click a stage to inspect</span>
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
                className={`flex-1 rounded-md border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'border-accent bg-accent-soft/75'
                    : 'border-border bg-surface hover:border-muted'
                }`}
              >
                <div
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-accent' : 'text-muted'
                  }`}
                >
                  0{index + 1}
                </div>
                <div className="mt-0.5 text-xs font-medium text-ink">
                  {node.label}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-muted">
                  {node.sublabel}
                </div>
              </button>
              {index < nodes.length - 1 ? (
                <div
                  className="hidden items-center text-muted/60 sm:flex"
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
        <div className="mt-3 flex items-start gap-2.5 rounded-md border border-border/80 bg-surface/80 px-3.5 py-2.5 text-xs">
          <span className="mt-0.5 shrink-0 font-mono text-[11px] text-accent">
            [0{activeIndex + 1}]
          </span>
          <p className="leading-relaxed text-charcoal">{activeNode.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
