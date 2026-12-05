import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

export function Hero() {
  const { hero, meta, socials } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-atelier pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      {/* Subtle Architectural Grid & Warm Bronze Illumination */}
      <div
        className="atelier-grid pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[32rem] w-[32rem] rounded-full bg-bronze/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-steel/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-container px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze-soft px-3.5 py-1.5 font-mono text-[11px] text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
                <span>{meta.availability}</span>
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-steel">
                {meta.standing}
              </span>
            </div>

            <p className="font-serif text-xl italic text-bronze sm:text-2xl">
              {hero.greeting}
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-ink sm:text-6xl">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {hero.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm font-semibold text-atelier shadow-bronze transition-colors hover:bg-bronze-light"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={meta.resumeUrl}
                download="Dakshita-Purbiya-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-bronze/50 bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-bronze hover:bg-elevated"
              >
                <Download className="h-4 w-4 text-bronze" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-steel hover:text-ink"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Direct Profile Links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-sm">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-bronze"
              >
                <Github className="h-4 w-4 text-bronze" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-bronze"
              >
                <Linkedin className="h-4 w-4 text-bronze" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>

              <span className="font-mono text-xs text-muted">
                {meta.location}
              </span>
            </div>
          </div>

          {/* Portrait Gallery Column */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <figure className="atelier-card relative overflow-hidden rounded-2xl border border-border p-3 shadow-atelier">
                {/* Architectural Corner Marks */}
                <span
                  className="pointer-events-none absolute left-5 top-5 z-10 h-4 w-4 border-l border-t border-bronze/70"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-5 top-5 z-10 h-4 w-4 border-r border-t border-bronze/70"
                  aria-hidden="true"
                />

                <div className="overflow-hidden rounded-xl bg-elevated">
                  <img
                    src={hero.portraitSrc}
                    alt={hero.portraitAlt}
                    width={800}
                    height={860}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="aspect-[4/4.35] w-full object-cover object-top"
                  />
                </div>

                <figcaption className="mt-3.5 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <div className="font-serif text-lg font-medium text-ink">
                      {meta.name}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
                      {meta.goal}
                    </div>
                  </div>
                  <AtelierMonogram size="sm" />
                </figcaption>
              </figure>

              {/* Compact Atelier Metadata Strip */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {hero.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-surface px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {item.label}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
