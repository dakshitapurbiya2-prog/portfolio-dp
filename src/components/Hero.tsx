import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

export function Hero() {
  const { hero, meta, socials } = PORTFOLIO_DATA;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handlePortraitTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 6 });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-atelier pb-20 pt-8 sm:pb-28 sm:pt-12"
    >
      {/* Architectural Grid & Atmospheric Light */}
      <div
        className="atelier-grid pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[32rem] w-[32rem] rounded-full bg-bronze/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-container px-6 lg:px-8">
        {/* Top Studio Telemetry Rule */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
              <span>{meta.availability}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">23.2599° N · 77.4126° E</span>
            <span className="text-bronze">
              BHOPAL {istTime ? `· ${istTime} IST` : ''}
            </span>
          </div>
        </div>

        {/* Asymmetric Museum Editorial Spread */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
              {meta.standing}
            </div>

            <p className="mt-4 font-serif text-2xl italic text-bronze sm:text-3xl">
              {hero.greeting}
            </p>

            <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.01] tracking-tight text-ink sm:text-7xl">
              Exploring <span className="italic text-bronze">intelligence.</span>
              <br />
              Building possibilities.
            </h1>

            <p className="mt-7 max-w-xl border-l border-bronze/50 pl-5 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {hero.intro}
            </p>

            {/* Primary CTA Row — Sharp Architectural Trim */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden bg-bronze px-6 py-3.5 text-sm font-semibold text-atelier shadow-bronze transition-colors hover:bg-bronze-light"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={meta.resumeUrl}
                download="Dakshita-Purbiya-Resume.pdf"
                className="inline-flex items-center gap-2 border border-bronze/55 bg-surface px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-bronze hover:bg-elevated"
              >
                <Download className="h-4 w-4 text-bronze" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-border bg-transparent px-5 py-3.5 text-sm font-medium text-ink-secondary transition-colors hover:border-steel hover:text-ink"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Editorial Profile Ledger Links */}
            <div className="mt-10 flex flex-wrap items-center gap-7 border-t border-border pt-6 text-sm">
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

              <span className="font-mono text-xs text-muted">{meta.location}</span>
            </div>
          </div>

          {/* Arched Heritage-Modern Portrait Plinth with Subtle 3D Pointer Tilt */}
          <div className="lg:col-span-5">
            <div
              className="relative mx-auto max-w-md lg:ml-auto lg:mr-0"
              style={{ perspective: '1000px' }}
              onPointerMove={handlePortraitTilt}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              {/* Rotating Circular Atelier Colophon Seal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-7 -top-7 z-20 hidden h-24 w-24 items-center justify-center sm:flex"
              >
                <svg viewBox="0 0 100 100" className="atelier-spin h-full w-full">
                  <defs>
                    <path
                      id="colophonCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <circle cx="50" cy="50" r="46" stroke="#C8A27A" strokeOpacity="0.35" strokeWidth="0.7" fill="none" />
                  <text className="fill-bronze font-mono text-[7.5px] uppercase tracking-[0.22em]">
                    <textPath href="#colophonCircle">
                      MODERN DIGITAL ATELIER · FUTURE LAB ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute h-2 w-2 rotate-45 border border-bronze bg-atelier" />
              </div>

              <figure
                className="atelier-plate relative border border-border p-3.5 shadow-atelier transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* Architectural Keystone Bracket Marks */}
                <span
                  className="pointer-events-none absolute left-2 top-2 z-10 h-4 w-4 border-l border-t border-bronze/75"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-2 top-2 z-10 h-4 w-4 border-r border-t border-bronze/75"
                  aria-hidden="true"
                />

                {/* Arched Portrait Frame (Preserving exact natural portrait appearance) */}
                <div className="relative overflow-hidden rounded-t-[130px] border border-bronze/30 bg-elevated">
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
                  {/* Subtle Metallic Cusped Crown Line Overlay (does not obscure face) */}
                  <svg
                    viewBox="0 0 400 120"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 w-full"
                    fill="none"
                  >
                    <path
                      d="M8 118C8 56 76 18 148 10C172 7 188 4 200 1C212 4 228 7 252 10C324 18 392 56 392 118"
                      stroke="#C8A27A"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                <figcaption className="mt-4 flex items-center justify-between border-t border-border px-1 pt-3.5">
                  <div>
                    <div className="font-serif text-xl font-medium text-ink">
                      {meta.name}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
                      {meta.goal}
                    </div>
                  </div>
                  <AtelierMonogram size="sm" />
                </figcaption>
              </figure>

              {/* Sharp Architectural Specimen Strip */}
              <div className="mt-3 grid grid-cols-3 divide-x divide-border border border-border bg-surface">
                {hero.highlights.map((item) => (
                  <div key={item.label} className="px-3 py-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {item.label}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink">{item.value}</div>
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
