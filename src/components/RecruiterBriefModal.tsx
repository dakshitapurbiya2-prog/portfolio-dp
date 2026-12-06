import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  Trophy,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

interface RecruiterBriefModalProps {
  open: boolean;
  onClose: () => void;
}

export function RecruiterBriefModal({ open, onClose }: RecruiterBriefModalProps) {
  const { meta, education, projects, certifications, leadership, socials } = PORTFOLIO_DATA;
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const summaryText = [
    `${meta.name} — ${meta.standing}`,
    `${education.institution}, ${education.location} (${education.duration})`,
    `Academics: Semester 2 SGPA 8.19 · CGPA 7.75`,
    `Projects: GeoLens-AI (SIH 2026), Jan Adhikar (BGI Hackathon 2026), StudentInsight`,
    `Core Stack: Python, PyTorch, Transformers, FastAPI, Streamlit, Pandas, Git`,
    `Leadership: Joint Secretary (English Club), Anchor (Bansal Utsav, Kavya Diwas, FDP 2026)`,
    `Contact: ${socials.email} | GitHub: ${socials.github} | LinkedIn: ${socials.linkedin}`,
  ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="60-Second Recruiter and Judge Brief"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-bronze/40 bg-surface p-6 shadow-atelier sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3.5">
            <AtelierMonogram size="md" />
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                <Briefcase className="h-3.5 w-3.5" />
                <span>60-Second Recruiter &amp; Judge Brief</span>
              </div>
              <h3 className="mt-1 font-serif text-3xl font-medium text-ink">
                {meta.name}
              </h3>
              <p className="font-mono text-xs text-steel">
                {meta.standing} · {education.institution}, {education.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close recruiter brief"
            className="rounded-full border border-border bg-atelier p-2 text-muted transition-colors hover:border-bronze hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Key Facts Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-atelier/85 p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-bronze">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Academic Standing</span>
            </div>
            <div className="mt-2 font-serif text-2xl font-medium text-ink">
              SGPA 8.19
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-muted">
              CGPA 7.75 · Cohort {education.duration}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-atelier/85 p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-bronze">
              <Trophy className="h-3.5 w-3.5" />
              <span>Hackathon Builds</span>
            </div>
            <div className="mt-2 font-serif text-2xl font-medium text-ink">
              2 Hackathons
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-muted">
              SIH 2026 &amp; BGI Hackathon 2026
            </div>
          </div>

          <div className="rounded-xl border border-border bg-atelier/85 p-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-bronze">
              <Award className="h-3.5 w-3.5" />
              <span>Certifications</span>
            </div>
            <div className="mt-2 font-serif text-2xl font-medium text-ink">
              {certifications.length} Completed
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-muted">
              Harvard CS50P, Scholar, Saylor
            </div>
          </div>
        </div>

        {/* Projects + Contributions */}
        <div className="mt-6 rounded-xl border border-border bg-atelier/60 p-5">
          <div className="font-mono text-xs uppercase tracking-wider text-bronze">
            Featured Engineering Work
          </div>
          <div className="mt-3 space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-1 border-b border-border/70 pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-serif text-lg font-medium text-ink">
                    {p.title}
                  </span>
                  <span className="ml-2 font-mono text-[11px] text-steel">
                    ({p.context})
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  Role: <strong className="font-normal text-ink">{p.contribution}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Core Stack & Leadership */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-atelier/60 p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-bronze">
              Primary Stack
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Python, C, C++, PyTorch, Transformers, IndicBERT, spaCy, Scikit-learn, FastAPI, Streamlit, Pandas, Plotly, SQLite, Git &amp; GitHub.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-atelier/60 p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-bronze">
              Communication &amp; Leadership
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {leadership.items[0].role}, Campus Event Anchor (Bansal Utsav, Kavya Diwas, FDP 2026), Third Prize — Kavya Diwas 2025.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <div className="flex flex-wrap gap-2.5">
            <a
              href={meta.resumeUrl}
              download="Dakshita-Purbiya-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-bronze px-4 py-2 text-xs font-semibold text-atelier hover:bg-bronze-light"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-atelier px-4 py-2 font-mono text-xs text-ink-secondary hover:border-bronze hover:text-ink"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-bronze" />
                  <span>Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>

          <a
            href={`mailto:${socials.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-bronze hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{socials.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
