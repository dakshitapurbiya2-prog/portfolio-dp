import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="border-b border-border bg-surface/35 py-20 sm:py-24">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="Technical Skills"
          title="Core stack & tools I work with."
          description="Focused fundamentals across programming, AI/ML workflows, backend services, and everyday developer tooling."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="spotlight-card flex flex-col justify-between rounded-xl border border-border p-6 shadow-card transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink">
                    {group.category}
                  </h3>
                  <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-[10px] tracking-wider text-accent">
                    {group.tag}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-charcoal"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
