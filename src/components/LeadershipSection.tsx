import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function LeadershipSection() {
  const { leadership } = PORTFOLIO_DATA;

  return (
    <section id="leadership" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Leadership & Beyond Code"
          title="Communication, anchoring & campus leadership."
          description={leadership.intro}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="spotlight-card rounded-xl border border-border p-6 shadow-card">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Core Strengths
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Alongside AI &amp; software development, I actively build stage presence, collaborative leadership, and clear technical communication.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {leadership.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="rounded border border-border bg-elevated px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-border pl-6 sm:pl-8">
              {leadership.items.map((item) => (
                <li key={item.id} className="relative pb-9 last:pb-0">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper sm:-left-[37px]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-accent">
                      {item.year}
                    </span>
                    <span className="text-border" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-medium text-ink">
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted">{item.organization}</p>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
