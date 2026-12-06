import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

export function Footer() {
  const { meta, socials } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-atelier py-12">
      <div className="mx-auto flex max-w-container flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div className="flex items-center gap-3.5">
          <AtelierMonogram size="md" />
          <div>
            <div className="font-serif text-lg font-medium text-ink">{meta.name}</div>
            <p className="font-mono text-xs text-muted">
              {meta.atelierLabel} · {meta.standing} · Bhopal
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-muted">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bronze"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bronze"
          >
            LinkedIn
          </a>
          <a
            href={socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bronze"
          >
            LeetCode
          </a>
          <a
            href={socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-bronze"
          >
            HackerRank
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-ink transition-colors hover:border-bronze hover:text-bronze"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-container flex-wrap items-center justify-between gap-2 border-t border-border px-6 pt-6 font-mono text-[11px] text-muted lg:px-8">
        <span>
          &copy; {currentYear} {meta.name}. Modern Digital Atelier — Built with React, TypeScript &amp; Tailwind CSS.
        </span>
        <span className="hidden sm:inline text-bronze">
          Tip: Press Ctrl+K / ⌘K for Quick Atelier Jump
        </span>
      </div>
    </footer>
  );
}
