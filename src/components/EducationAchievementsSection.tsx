import { Award, GraduationCap, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function EducationAchievementsSection() {
  const { education, certifications } = PORTFOLIO_DATA;

  return (
    <section id="education" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            label="Education & Achievements"
            title="Academic groundwork, certifications & hackathons."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* B.Tech Education + SGPA */}
            <div className="lg:col-span-6">
              <div className="atelier-card flex h-full flex-col justify-between rounded-2xl border border-border p-6 shadow-atelier sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-bronze">
                      <GraduationCap className="h-4 w-4" />
                      <span>Education</span>
                    </div>
                    <span className="rounded-full border border-bronze/35 bg-bronze-soft px-3 py-0.5 font-mono text-[11px] text-bronze">
                      {education.currentStanding}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-3xl font-medium text-ink">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-base text-ink-secondary">
                    {education.institution}, {education.location}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {education.duration}
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {education.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border bg-atelier/85 p-4"
                      >
                        <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          {metric.label}
                        </div>
                        <div className="mt-1.5 font-serif text-3xl font-medium text-bronze">
                          {metric.value}
                        </div>
                        {metric.note ? (
                          <div className="mt-1 font-mono text-[11px] text-steel">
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

            {/* Certifications + Hackathons */}
            <div className="space-y-8 lg:col-span-6">
              <div className="atelier-card rounded-2xl border border-border p-6 shadow-atelier sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-bronze">
                  <Award className="h-4 w-4" />
                  <span>Certifications</span>
                </div>

                <ul className="mt-5 divide-y divide-border">
                  {certifications.map((cert, index) => (
                    <li
                      key={cert.title}
                      className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-0"
                    >
                      <span className="mt-0.5 font-mono text-xs text-bronze">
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
                    </li>
                  ))}
                </ul>
              </div>

              <div className="atelier-card rounded-2xl border border-border p-6 shadow-atelier sm:p-8">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-steel">
                  <Trophy className="h-4 w-4" />
                  <span>Hackathon Participation</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {education.hackathons.map((hack) => (
                    <div
                      key={hack.event}
                      className="rounded-xl border border-border bg-atelier/80 p-4"
                    >
                      <div className="font-mono text-[11px] text-bronze">
                        {hack.event}
                      </div>
                      <div className="mt-1 font-serif text-xl font-medium text-ink">
                        {hack.project}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-muted">
                        {hack.team}
                      </div>
                      <div className="mt-2 text-xs text-ink-secondary">
                        {hack.focus}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
