import { useEffect, useState } from 'react';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ThemeVariant } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'technical-world', label: 'Technical World' },
  { id: 'coding-journey', label: 'Coding Journey' },
  { id: 'beyond-screen', label: 'Beyond Screen' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: ThemeVariant;
  onToggleTheme: () => void;
  onReplayPortal: () => void;
}

export function Navbar({ theme, onToggleTheme, onReplayPortal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border bg-atelier/95 backdrop-blur-md'
          : 'border-b border-border/50 bg-atelier/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight text-ink"
        >
          <AtelierMonogram size="sm" />
          <div className="flex flex-col">
            <span className="font-serif text-base font-semibold leading-none tracking-wide text-ink">
              {PORTFOLIO_DATA.meta.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bronze">
              {PORTFOLIO_DATA.meta.atelierLabel}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm transition-colors ${
                  isActive ? 'font-medium text-bronze' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplayPortal}
            title="Open architectural portal"
            className="hidden h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] text-ink-secondary transition-colors hover:border-bronze/60 hover:text-bronze sm:inline-flex"
          >
            <Sparkles className="h-3 w-3 text-bronze" />
            <span>Portal</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'atelier'
                ? 'Switch to Warm Ivory light theme'
                : 'Switch to Midnight Atelier dark theme'
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] text-ink-secondary transition-colors hover:border-bronze/60 hover:text-ink"
          >
            {theme === 'atelier' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-bronze" />
                <span className="hidden sm:inline">Ivory</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-bronze" />
                <span className="hidden sm:inline">Midnight</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-bronze lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-1 text-sm ${
                    activeId === item.id ? 'font-medium text-bronze' : 'text-ink-secondary'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onReplayPortal();
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-bronze/40 bg-bronze-soft px-4 py-2 font-mono text-xs text-ink"
          >
            <Sparkles className="h-3.5 w-3.5 text-bronze" />
            <span>Replay Architectural Portal</span>
          </button>
        </nav>
      ) : null}
    </header>
  );
}
