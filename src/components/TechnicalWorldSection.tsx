import { useState } from 'react';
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

export function TechnicalWorldSection({
  onSelectProjectFromSkill,
}: TechnicalWorldSectionProps) {
  const { skills, projects } = PORTFOLIO_DATA;
  const [selectedSkill, setSelectedSkill] = useState<string>('PyTorch');

  const activeSkillData = skills
    .flatMap((group) =>
      group.items.map((item) => ({ ...item, category: group.category }))
    )
    .find((item) => item.name === selectedSkill);

  const matchingProjects = projects.filter((project) =>
    activeSkillData?.projects.includes(project.id)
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
            description="Select any skill below to trace how it connects to real projects across my portfolio—without arbitrary rating bars."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((group) => {
              const Icon = CATEGORY_ICONS[group.id] ?? Code2;
              return (
                <div
                  key={group.id}
                  className="atelier-card flex flex-col justify-between rounded-2xl border border-border p-6 shadow-atelier sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bronze/35 bg-bronze-soft text-bronze">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-medium text-ink">
                            {group.category}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                        {group.tag}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {group.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const isSelected = selectedSkill === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setSelectedSkill(item.name)}
                            aria-pressed={isSelected}
                            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                              isSelected
                                ? 'border-bronze bg-bronze text-atelier font-medium'
                                : 'border-border bg-elevated text-ink-secondary hover:border-bronze/60 hover:text-ink'
                            }`}
                          >
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Skill-to-Project Trace Panel */}
          <div className="mt-8 rounded-2xl border border-border bg-atelier p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                  Applied Stack Inspector · {activeSkillData?.category}
                </div>
                <h3 className="mt-1 font-serif text-2xl text-ink">
                  {selectedSkill}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {matchingProjects.length > 0 ? (
                  matchingProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProjectFromSkill(proj.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze-soft px-4 py-1.5 font-mono text-xs text-ink transition-colors hover:border-bronze hover:bg-bronze hover:text-atelier"
                    >
                      <span>{proj.title}</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  ))
                ) : (
                  <span className="rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted">
                    Practiced in algorithmic problem-solving &amp; coursework
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
