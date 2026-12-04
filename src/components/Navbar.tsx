import { useEffect, useRef, useState } from 'react';
import { Command, Menu, Palette, X } from 'lucide-react';
import { PORTFOLIO_DATA, THEME_VARIANTS, type ThemeVariant } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'problem-solving', label: 'Solve' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: ThemeVariant;
  onSelectTheme: (theme: ThemeVariant) => void;
  onOpenPalette: () => void;
}

export function Navbar({ theme, onSelectTheme, onOpenPalette }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setThemeMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [themeMenuOpen]);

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
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const currentVariant = THEME_VARIANTS.find((v) => v.id === theme) ?? THEME_VARIANTS[0];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-border bg-paper/90 backdrop-blur-md'
          : 'border-b border-border/50 bg-paper/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-ink"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-accent/40 bg-accent-soft font-mono text-xs font-medium text-accent transition-colors group-hover:border-accent">
            {PORTFOLIO_DATA.meta.initials}
          </span>
          <span>{PORTFOLIO_DATA.meta.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-sm transition-colors ${
                  isActive ? 'font-medium text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Theme Variant Switcher */}
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-expanded={themeMenuOpen}
              aria-label="Switch theme variant"
              className="inline-flex h-8 items-center gap-2 rounded-md border border-border bg-surface px-2.5 font-mono text-[11px] text-charcoal transition-colors hover:border-accent/60 hover:text-ink"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: currentVariant.swatch }}
              />
              <span className="hidden sm:inline">{currentVariant.label}</span>
              <Palette className="h-3.5 w-3.5 text-muted sm:hidden" />
            </button>

            {themeMenuOpen ? (
              <div
                className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-surface p-1.5 shadow-card"
                role="menu"
              >
                <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                  Theme Variant
                </div>
                {THEME_VARIANTS.map((variant) => {
                  const selected = variant.id === theme;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onSelectTheme(variant.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded px-2.5 py-2 text-left text-xs transition-colors ${
                        selected
                          ? 'bg-accent-soft font-medium text-ink'
                          : 'text-charcoal hover:bg-elevated'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: variant.swatch }}
                        />
                        <span>{variant.label}</span>
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {variant.mode}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation palette"
            className="hidden h-8 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-ink sm:inline-flex"
          >
            <Command className="h-3 w-3 text-accent" />
            <span>K</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors hover:border-accent lg:hidden"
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
                    activeId === item.id ? 'font-medium text-accent' : 'text-charcoal'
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
              onOpenPalette();
            }}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-paper px-3 py-2 font-mono text-xs text-charcoal"
          >
            <Command className="h-3.5 w-3.5 text-accent" />
            <span>Quick Jump &amp; Variants</span>
          </button>
        </nav>
      ) : null}
    </header>
  );
}
