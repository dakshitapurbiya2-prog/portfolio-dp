import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="01"
          label="About Me"
          title="Learning by building, one practical system at a time."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-lg leading-relaxed text-ink">{about.lead}</p>
            <p className="text-base leading-relaxed text-muted">{about.body}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="spotlight-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Focus &amp; Interests
                </h3>
                <span className="font-mono text-[11px] text-accent">
                  AI / ML Track
                </span>
              </div>
              <ul className="divide-y divide-border">
                {about.interests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-accent">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-charcoal sm:text-base">
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
