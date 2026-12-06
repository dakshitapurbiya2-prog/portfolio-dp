import { useState } from 'react';
import { Mic2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function BeyondScreenSection() {
  const { leadership } = PORTFOLIO_DATA;
  const [focusedId, setFocusedId] = useState<string>(leadership.items[0]?.id ?? '');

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

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Editorial Stage Programme Prologue */}
            <div className="lg:col-span-4">
              <div className="atelier-plate border border-border p-6 shadow-atelier sm:p-7">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-bronze">
                    Stage Programme
                  </span>
                  <Mic2 className="h-4 w-4 text-bronze" />
                </div>

                <h3 className="mt-5 font-serif text-3xl font-medium text-ink">
                  Voice &amp; Collaboration
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  From anchoring flagship institute events to leading student initiatives, public speaking shapes how technical ideas resonate with people.
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  {leadership.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="border border-border bg-elevated px-3 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Playbill Rows with Warm Stage Spotlight Hover */}
            <div className="lg:col-span-8">
              <ol className="divide-y divide-border border-y border-border">
                {leadership.items.map((item, idx) => {
                  const isFocused = focusedId === item.id;
                  return (
                    <li
                      key={item.id}
                      onMouseEnter={() => setFocusedId(item.id)}
                      onClick={() => setFocusedId(item.id)}
                      className={`group relative cursor-pointer px-4 py-6 transition-all duration-300 sm:px-6 ${
                        isFocused ? 'bg-bronze-soft/75' : 'bg-transparent hover:bg-surface/60'
                      }`}
                    >
                      {/* Vertical Active Spotlight Accent Bar */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-0.5 transition-all duration-300 ${
                          isFocused ? 'bg-bronze opacity-100' : 'bg-transparent opacity-0'
                        }`}
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span className="text-bronze">ACT 0{idx + 1}</span>
                          <span className="text-border" aria-hidden="true">
                            /
                          </span>
                          <span className="uppercase tracking-wider text-steel">
                            {item.type}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-bronze">{item.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-medium text-ink sm:text-3xl">
                        {item.role}
                      </h3>

                      <p className="mt-1 font-mono text-xs text-muted">
                        {item.organization}
                      </p>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
