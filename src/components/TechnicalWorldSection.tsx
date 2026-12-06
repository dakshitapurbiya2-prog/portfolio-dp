import { useMemo, useState } from 'react';
import { ArrowDownRight, BrainCircuit, Code2, Server, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'ai-ml': BrainCircuit,
  development: Server,
  tools: Wrench,
};

interface TechnicalWorldSectionProps {
  onSelectProjectFromSkill: (projectId: string) => void;
}

const PROJECT_NODES: Record<string, { x: number; y: number; label: string; short: string }> = {
  'geolens-ai': { x: 375, y: 74, label: 'GeoLens-AI', short: 'GEOLENS' },
  'jan-adhikar': { x: 392, y: 205, label: 'Jan Adhikar', short: 'JAN ADHIKAR' },
  'student-insight': { x: 365, y: 332, label: 'StudentInsight', short: 'INSIGHT' },
};

export function TechnicalWorldSection({
  onSelectProjectFromSkill,
}: TechnicalWorldSectionProps) {
  const { skills, projects } = PORTFOLIO_DATA;
  const [selectedSkill, setSelectedSkill] = useState<string>('PyTorch');

  const allSkillNodes = useMemo(() => {
    const flat = skills.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        category: group.category,
        tag: group.tag,
      }))
    );

    return flat.map((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      return {
        ...item,
        x: col === 0 ? 18 : 154,
        y: 34 + row * 34,
      };
    });
  }, [skills]);

  const activeSkillData =
    allSkillNodes.find((item) => item.name === selectedSkill) ?? allSkillNodes[0];

  const matchingProjects = projects.filter((project) =>
    activeSkillData.projects.includes(project.id)
  );

  return (
    <section
      id="technical-world"
      className="border-b border-border bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            label="My Technical World"
            title="Tools, models & engineering foundations."
            description="Hover or select any discipline node inside the Neural Constellation to trace its live architectural filaments into working projects—zero arbitrary percentages."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Interactive Astrolabe Synaptic Constellation Graph */}
            <div className="atelier-plate border border-border p-5 shadow-atelier sm:p-6 lg:col-span-6">
              <div className="mb-3 flex items-center justify-between border-b border-border pb-3 font-mono text-[11px]">
                <span className="uppercase tracking-[0.16em] text-bronze">
                  Synaptic Constellation · Live Map
                </span>
                <span className="text-steel">
                  {activeSkillData.projects.length} Connected Project
                  {activeSkillData.projects.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="relative overflow-hidden border border-border/80 bg-[#070A10]">
                <svg
                  viewBox="0 0 460 406"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Interactive skill-to-project neural constellation"
                >
                  {/* Astrolabe orbital arcs */}
                  <circle
                    cx="390"
                    cy="205"
                    r="160"
                    fill="none"
                    stroke="#272E3E"
                    strokeWidth="0.8"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx="390"
                    cy="205"
                    r="95"
                    fill="none"
                    stroke="#6E8FA6"
                    strokeOpacity="0.22"
                    strokeWidth="0.7"
                  />

                  {/* Dim background synaptic filaments */}
                  {allSkillNodes.map((node) =>
                    node.projects.map((pid) => {
                      const target = PROJECT_NODES[pid];
                      if (!target) return null;
                      const isActive = node.name === activeSkillData.name;
                      const cx1 = (node.x + target.x) * 0.52;
                      const cy1 = node.y;
                      return (
                        <path
                          key={`${node.name}-${pid}`}
                          d={`M ${node.x + 12} ${node.y} Q ${cx1} ${cy1} ${target.x - 10} ${target.y}`}
                          fill="none"
                          stroke={isActive ? '#E2C69E' : '#272E3E'}
                          strokeOpacity={isActive ? 0.92 : 0.35}
                          strokeWidth={isActive ? 1.8 : 0.7}
                        />
                      );
                    })
                  )}

                  {/* Skill Star Nodes */}
                  {allSkillNodes.map((node) => {
                    const active = node.name === activeSkillData.name;
                    return (
                      <g
                        key={node.name}
                        className="cursor-pointer"
                        onMouseEnter={() => setSelectedSkill(node.name)}
                        onClick={() => setSelectedSkill(node.name)}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={active ? 6 : 3.5}
                          fill={active ? '#C8A27A' : '#161C29'}
                          stroke={active ? '#E2C69E' : '#6E8FA6'}
                          strokeWidth={active ? 1.6 : 1}
                        />
                        <text
                          x={node.x + 10}
                          y={node.y + 3.5}
                          fill={active ? '#F4EFE6' : '#939BAA'}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize={active ? '9.5' : '8.5'}
                          fontWeight={active ? '600' : '400'}
                        >
                          {node.name}
                        </text>
                      </g>
                    );
                  })}

                  {/* Project Core Anchor Stars */}
                  {Object.entries(PROJECT_NODES).map(([pid, target]) => {
                    const highlighted = activeSkillData.projects.includes(pid);
                    return (
                      <g
                        key={pid}
                        className="cursor-pointer"
                        onClick={() => onSelectProjectFromSkill(pid)}
                      >
                        <circle
                          cx={target.x}
                          cy={target.y}
                          r={highlighted ? 24 : 18}
                          fill={highlighted ? '#201B16' : '#0F131D'}
                          stroke={highlighted ? '#E2C69E' : '#272E3E'}
                          strokeWidth={highlighted ? 1.5 : 1}
                        />
                        <polygon
                          points={`${target.x},${target.y - 6} ${target.x + 6},${target.y} ${target.x},${target.y + 6} ${target.x - 6},${target.y}`}
                          fill={highlighted ? '#C8A27A' : '#6E8FA6'}
                        />
                        <text
                          x={target.x}
                          y={target.y + (highlighted ? 36 : 30)}
                          textAnchor="middle"
                          fill={highlighted ? '#E2C69E' : '#939BAA'}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="8.5"
                          letterSpacing="1.2"
                        >
                          {target.short}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Constellation Architectural Readout */}
              <div className="mt-4 flex flex-col justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-center">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    Selected Specimen · {activeSkillData.category}
                  </div>
                  <div className="mt-1 font-serif text-2xl font-medium text-ink">
                    {activeSkillData.name}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {matchingProjects.length > 0 ? (
                    matchingProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProjectFromSkill(proj.id)}
                        className="inline-flex items-center gap-1.5 border border-bronze/55 bg-bronze-soft px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:bg-bronze hover:text-atelier"
                      >
                        <span>{proj.title}</span>
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      </button>
                    ))
                  ) : (
                    <span className="font-mono text-xs text-muted">
                      Core Algorithmic &amp; DSA Practice
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Structured Editorial Specimen Ledger */}
            <div className="divide-y divide-border border border-border bg-surface/65 lg:col-span-6">
              {skills.map((group) => {
                const Icon = CATEGORY_ICONS[group.id] ?? Code2;
                return (
                  <div key={group.id} className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-bronze" />
                        <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                        {group.tag}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                      {group.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const isSelected = selectedSkill === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setSelectedSkill(item.name)}
                            aria-pressed={isSelected}
                            className={`border px-3 py-1 font-mono text-xs transition-colors ${
                              isSelected
                                ? 'border-bronze bg-bronze font-medium text-atelier'
                                : 'border-border bg-atelier/75 text-ink-secondary hover:border-bronze/60 hover:text-ink'
                            }`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
