import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { meta, socials } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/60 py-10">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <div className="text-sm font-medium text-ink">{meta.name}</div>
          <p className="mt-1 font-mono text-xs text-muted">
            {meta.standing} · {meta.goal} · Bansal Institute of Science and Technology, Bhopal
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-muted">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a href={`mailto:${socials.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono text-charcoal transition-colors hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-container border-t border-border px-6 pt-6 font-mono text-[11px] text-muted lg:px-8">
        &copy; {currentYear} {meta.name}. Built with React, TypeScript &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
