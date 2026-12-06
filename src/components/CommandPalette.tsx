import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Download,
  FolderGit2,
  Github,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ThemeVariant } from '../data/portfolio';

interface CommandAction {
  id: string;
  group: 'Navigate' | 'Case Studies' | 'Actions' | 'Profiles';
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeVariant;
  onToggleTheme: () => void;
  onReplayPortal: () => void;
  onOpenBrief: () => void;
  onInspectProject: (projectId: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onReplayPortal,
  onOpenBrief,
  onInspectProject,
}: CommandPaletteProps) {
  const { projects, meta, socials } = PORTFOLIO_DATA;
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIdx(0);
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    };

    return [
      {
        id: 'brief',
        group: 'Actions',
        label: 'Open 60-Second Recruiter Brief',
        hint: 'Summary sheet',
        run: () => {
          onClose();
          onOpenBrief();
        },
      },
      {
        id: 'theme',
        group: 'Actions',
        label:
          theme === 'atelier'
            ? 'Switch to Warm Ivory Light Theme'
            : 'Switch to Midnight Atelier Dark Theme',
        hint: 'Appearance',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'portal',
        group: 'Actions',
        label: 'Replay Architectural Portal Intro',
        hint: 'Intro',
        run: () => {
          onClose();
          onReplayPortal();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy Email (${socials.email})`,
        hint: copiedEmail ? 'Copied' : 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(socials.email);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            // ignore clipboard errors
          }
          onClose();
        },
      },
      {
        id: 'download-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'PDF',
        run: () => {
          const link = document.createElement('a');
          link.href = meta.resumeUrl;
          link.download = 'Dakshita-Purbiya-Resume.pdf';
          link.click();
          onClose();
        },
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies' as const,
        label: `${p.title} — ${p.context}`,
        hint: 'Inspect brief',
        run: () => {
          onClose();
          document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: 'smooth' });
          onInspectProject(p.id);
        },
      })),
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Section 01 · Projects',
        hint: '#projects',
        run: () => jump('projects'),
      },
      {
        id: 'nav-stack',
        group: 'Navigate',
        label: 'Section 02 · Technical World',
        hint: '#technical-world',
        run: () => jump('technical-world'),
      },
      {
        id: 'nav-code',
        group: 'Navigate',
        label: 'Section 03 · Coding Journey',
        hint: '#coding-journey',
        run: () => jump('coding-journey'),
      },
      {
        id: 'nav-stage',
        group: 'Navigate',
        label: 'Section 04 · Beyond the Screen',
        hint: '#beyond-screen',
        run: () => jump('beyond-screen'),
      },
      {
        id: 'nav-edu',
        group: 'Navigate',
        label: 'Section 05 · Education & Achievements',
        hint: '#education',
        run: () => jump('education'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Section 06 · Contact',
        hint: '#contact',
        run: () => jump('contact'),
      },
      {
        id: 'ext-github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        hint: 'External',
        run: () => {
          window.open(socials.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        run: () => {
          window.open(socials.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [
    copiedEmail,
    meta.resumeUrl,
    onClose,
    onInspectProject,
    onOpenBrief,
    onReplayPortal,
    onToggleTheme,
    projects,
    socials.email,
    socials.github,
    socials.linkedin,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIdx((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIdx((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].run();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, filtered, onClose, open]);

  if (!open) return null;

  const iconForAction = (id: string) => {
    if (id === 'brief') return Briefcase;
    if (id === 'theme') return theme === 'atelier' ? Sun : Moon;
    if (id === 'portal') return Sparkles;
    if (id === 'copy-email') return copiedEmail ? Check : Copy;
    if (id === 'download-resume') return Download;
    if (id.startsWith('proj-')) return FolderGit2;
    if (id === 'ext-github') return Github;
    if (id === 'ext-linkedin') return Linkedin;
    return ArrowRight;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Quick Navigation Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-bronze/40 bg-surface shadow-atelier"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 text-bronze" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, section, theme, or recruiter brief..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-full border border-border p-1 text-muted hover:border-bronze hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-muted">
              No matching commands found.
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = iconForAction(item.id);
                const selected = idx === activeIdx;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? 'bg-bronze-soft text-ink'
                          : 'text-ink-secondary hover:bg-elevated'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${selected ? 'text-bronze' : 'text-muted'}`}
                        />
                        <span className="text-sm">{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-atelier/70 px-4 py-2.5 font-mono text-[10px] text-muted">
          <span>↑↓ Navigate · Enter Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
