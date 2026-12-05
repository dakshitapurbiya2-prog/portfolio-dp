import { Mic2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function BeyondScreenSection() {
  const { leadership } = PORTFOLIO_DATA;

  return (
    <section
      id="beyond-screen"
      className="border-b border-border bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            label="Beyond the Screen"
            title="Leadership, stage presence & community."
            description={leadership.intro}
          />

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="atelier-card rounded-2xl border border-border p-6 shadow-atelier sm:p-7">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-bronze/35 bg-bronze-soft text-bronze">
                  <Mic2 className="h-4 w-4" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                  Voice &amp; Collaboration
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  From anchoring flagship institute events to leading student initiatives, communication shapes how technical work reaches people.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {leadership.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-full border border-border bg-elevated px-3 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-l border-border pl-6 sm:pl-9">
                {leadership.items.map((item) => (
                  <li key={item.id} className="relative pb-10 last:pb-0">
                    <span
                      className="absolute -left-6 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-bronze bg-atelier sm:-left-9"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-bronze">{item.year}</span>
                      <span className="text-border" aria-hidden="true">
                        /
                      </span>
                      <span className="uppercase tracking-wider text-steel">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
