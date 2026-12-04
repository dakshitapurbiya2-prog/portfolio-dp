import { useEffect, useState } from 'react';
import { ArrowRight, Command, Layers, Palette, Search, X } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  THEME_VARIANTS,
  type ThemeVariant,
} from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeVariant;
  onSelectTheme: (theme: ThemeVariant) => void;
  onInspectProject: (projectId: string) => void;
}

const SECTION_LINKS = [
  { id: 'about', label: '01 · About Me', subtitle: 'AI & ML focus and interests' },
  { id: 'skills', label: '02 · Technical Skills', subtitle: 'Programming, AI/ML, Dev, Tools' },
  { id: 'projects', label: '03 · Featured Projects', subtitle: 'GeoLens-AI, Jan Adhikar, StudentInsight' },
  { id: 'problem-solving', label: '04 · Problem Solving', subtitle: 'Beyond Building, I Solve.' },
  { id: 'leadership', label: '05 · Leadership & Beyond Code', subtitle: 'English Club & Anchoring' },
  { id: 'education', label: '06 · Education & Certifications', subtitle: 'B.Tech CSE (AI & ML) · 2025–2029' },
  { id: 'contact', label: '07 · Contact', subtitle: 'Email, LinkedIn, GitHub, Form' },
];

export function CommandPalette({
  open,
  onClose,
  theme,
  onSelectTheme,
  onInspectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filteredSections = SECTION_LINKS.filter(
    (s) => s.label.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
  );
  const filteredProjects = PORTFOLIO_DATA.projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.domain.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
  );

  const jumpToSection = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-accent" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or switch theme variant..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded border border-border p-1 text-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-5 overflow-y-auto p-4">
          {/* Theme Variants */}
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              <Palette className="h-3.5 w-3.5 text-accent" />
              <span>Theme Variants</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {THEME_VARIANTS.map((v) => {
                const active = theme === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onSelectTheme(v.id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                      active
                        ? 'border-accent bg-accent-soft text-ink'
                        : 'border-border bg-paper text-charcoal hover:border-muted'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: v.swatch }}
                      />
                      <span className="font-medium">{v.label}</span>
                    </span>
                    <span className="font-mono text-[10px] text-muted">{v.mode}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects */}
          {filteredProjects.length > 0 ? (
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                <Layers className="h-3.5 w-3.5 text-accent" />
                <span>Inspect Project Architecture</span>
              </div>
              <div className="space-y-1.5">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProject(project.id);
                    }}
                    className="flex w-full items-center justify-between rounded-lg border border-transparent bg-paper/60 px-3 py-2 text-left text-sm transition-colors hover:border-border hover:bg-elevated"
                  >
                    <div>
                      <span className="font-mono text-xs text-accent">
                        {project.number}
                      </span>{' '}
                      <span className="font-medium text-ink">{project.title}</span>
                      <span className="ml-2 text-xs text-muted">{project.domain}</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Sections */}
          {filteredSections.length > 0 ? (
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                <Command className="h-3.5 w-3.5 text-accent" />
                <span>Navigate Sections</span>
              </div>
              <div className="space-y-1">
                {filteredSections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => jumpToSection(section.id)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors hover:bg-elevated"
                  >
                    <div>
                      <div className="text-sm font-medium text-ink">{section.label}</div>
                      <div className="text-xs text-muted">{section.subtitle}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
