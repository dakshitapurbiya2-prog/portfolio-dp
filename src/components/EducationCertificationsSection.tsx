import { Award, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationCertificationsSection() {
  const { education, certifications } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="border-b border-border bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="06"
          label="Education & Certifications"
          title="Academic foundation & continuous coursework."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-6">
            <div className="spotlight-card flex h-full flex-col justify-between rounded-xl border border-border p-6 shadow-card sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </div>
                  <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    {education.currentStanding}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-normal text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-charcoal">
                  {education.institution}, {education.location}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {education.duration}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {education.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-border bg-paper/75 p-4"
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {metric.label}
                      </div>
                      <div className="mt-1.5 font-serif text-2xl text-ink">
                        {metric.value}
                      </div>
                      {metric.note ? (
                        <div className="mt-1 text-[11px] text-muted">
                          {metric.note}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-border pt-4 font-mono text-[11px] text-muted">
                {education.editableNote}
              </p>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="lg:col-span-6">
            <div className="spotlight-card flex h-full flex-col rounded-xl border border-border p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                <Award className="h-4 w-4" />
                <span>Certifications</span>
              </div>

              <ul className="mt-5 divide-y divide-border">
                {certifications.map((cert, index) => (
                  <li
                    key={cert.title}
                    className="flex items-start justify-between gap-4 py-4 first:pt-2 last:pb-0"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 font-mono text-xs text-accent">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-ink sm:text-base">
                          {cert.title}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-muted">
                          {cert.issuer}
                        </div>
                      </div>
                    </div>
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
