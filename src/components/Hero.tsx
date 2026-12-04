import { ArrowDownRight, ArrowUpRight, Cpu, Github, Linkedin, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Hero() {
  const { hero, meta, socials } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-paper pb-20 pt-12 sm:pb-28 sm:pt-16"
    >
      {/* Subtle Architectural Grid & Ambient Spotlight */}
      <div
        className="bg-grid-architectural pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-container px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs text-ink">
                <span
                  className="animate-status-dot h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{meta.availability}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
                <Cpu className="h-3 w-3 text-accent" />
                <span>{meta.standing}</span>
              </div>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {hero.heading}
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-medium leading-snug text-charcoal sm:text-xl">
              {hero.subheading}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {hero.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-paper shadow-glow transition-opacity hover:opacity-90"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-elevated"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            {/* Social Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-sm">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-charcoal transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4 text-accent" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-charcoal transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4 text-accent" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>

              <span className="font-mono text-xs text-muted">
                {meta.goal} · {meta.location}
              </span>
            </div>
          </div>

          {/* Right Column: Portrait + AI Engineer Spec Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm space-y-4 lg:ml-auto lg:mr-0">
              <figure className="spotlight-card overflow-hidden rounded-xl border border-border p-2.5 shadow-card">
                <div className="overflow-hidden rounded-lg bg-elevated">
                  <img
                    src={hero.portraitSrc}
                    alt={hero.portraitAlt}
                    width={800}
                    height={800}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <span className="text-charcoal">{meta.name}</span>
                  <span>BIST Bhopal · 2025–2029</span>
                </figcaption>
              </figure>

              {/* Compact Engineer Spec Card */}
              <div className="rounded-xl border border-border bg-surface/90 p-4 shadow-card">
                <div className="mb-3 flex items-center justify-between border-b border-border pb-2 font-mono text-[11px] text-muted">
                  <span className="flex items-center gap-1.5 text-accent">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>engineer_profile.json</span>
                  </span>
                  <span>v2.0</span>
                </div>
                <dl className="space-y-1.5 font-mono text-xs">
                  {hero.terminalLines.map((line) => (
                    <div key={line.key} className="flex items-baseline justify-between gap-3">
                      <dt className="text-muted">{line.key}:</dt>
                      <dd className="text-right text-charcoal">{line.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
