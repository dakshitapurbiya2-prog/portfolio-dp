import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Columns2,
  Layers,
  LayoutList,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectItem,
  type ProjectLayoutVariant,
} from '../data/portfolio';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  inspectedProjectId: string | null;
  onInspectProject: (projectId: string | null) => void;
}

export function ProjectsSection({
  inspectedProjectId,
  onInspectProject,
}: ProjectsSectionProps) {
  const { projects, socials } = PORTFOLIO_DATA;
  const [layoutVariant, setLayoutVariant] = useState<ProjectLayoutVariant>('detailed');

  const selectedProject: ProjectItem | null =
    projects.find((p) => p.id === inspectedProjectId) ?? null;

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onInspectProject(null);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject, onInspectProject]);

  return (
    <section id="projects" className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Featured Projects"
          title="Selected builds & hackathon systems."
          description="Practical applications built around Vision-Language AI, multilingual NLP, and academic document automation."
        />

        {/* Layout Variant Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-muted">
            Showing <span className="text-ink">{projects.length}</span> systems ·{' '}
            <span className="text-accent">AI / ML &amp; Full-Stack</span>
          </div>

          <div
            className="inline-flex rounded-lg border border-border bg-surface p-1"
            role="group"
            aria-label="Project layout variant"
          >
            <button
              type="button"
              onClick={() => setLayoutVariant('detailed')}
              aria-pressed={layoutVariant === 'detailed'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                layoutVariant === 'detailed'
                  ? 'bg-accent-soft text-accent'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              <span>Detailed View</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutVariant('compact')}
              aria-pressed={layoutVariant === 'compact'}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                layoutVariant === 'compact'
                  ? 'bg-accent-soft text-accent'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Grid Matrix</span>
            </button>
          </div>
        </div>

        {/* Detailed Variant */}
        {layoutVariant === 'detailed' ? (
          <div className="space-y-8">
            {projects.map((project) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="spotlight-card rounded-xl border border-border p-6 shadow-card sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-medium text-accent">
                      PROJECT {project.number}
                    </span>
                    <span className="text-border" aria-hidden="true">
                      |
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {project.context}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border bg-elevated px-3 py-1 font-mono text-[11px] text-charcoal">
                      {project.domain}
                    </span>
                    {project.theme ? (
                      <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
                        Theme: {project.theme}
                      </span>
                    ) : null}
                    {project.contribution ? (
                      <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
                        My Contribution: {project.contribution}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <h3 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-charcoal">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        Technologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-charcoal"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border bg-paper/70 p-5 lg:col-span-5">
                    <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Key Features
                    </h4>
                    <ul className="space-y-2.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-charcoal"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <ProjectArchitectureDiagram
                    nodes={project.architecture.nodes}
                    compact
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => onInspectProject(project.id)}
                    className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent-soft px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Inspect Project Details</span>
                  </button>

                  <div className="flex items-center gap-4 text-sm">
                    <a
                      href={project.repoUrl || socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-accent"
                    >
                      <span>{project.repoUrl ? 'Source Repository' : 'GitHub Profile'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Compact Grid Matrix Variant */
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="spotlight-card flex flex-col justify-between rounded-xl border border-border p-6 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-3 font-mono text-xs">
                    <span className="text-accent">PROJECT {project.number}</span>
                    <span className="text-muted">{project.domain}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl text-ink">{project.title}</h3>
                  <p className="mt-1 font-mono text-[11px] text-muted">{project.context}</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-elevated px-2 py-0.5 font-mono text-[11px] text-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => onInspectProject(project.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
                  >
                    <Layers className="h-3.5 w-3.5 text-accent" />
                    <span>Inspect Details</span>
                  </button>

                  <a
                    href={project.repoUrl || socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Individual Project Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => onInspectProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-border bg-surface p-6 shadow-card sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  PROJECT {selectedProject.number} · {selectedProject.context}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-serif text-3xl font-normal text-ink"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onInspectProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border bg-paper text-charcoal transition-colors hover:border-accent hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  Overview
                </h4>
                <p className="mt-2 text-base leading-relaxed text-charcoal">
                  {selectedProject.description}
                </p>
                {selectedProject.theme ? (
                  <p className="mt-2 font-mono text-xs text-muted">
                    Hackathon Theme: <span className="text-ink">{selectedProject.theme}</span>
                  </p>
                ) : null}
                {selectedProject.contribution ? (
                  <p className="mt-2 font-mono text-xs text-accent">
                    Primary Contribution: {selectedProject.contribution}
                  </p>
                ) : null}
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  System Architecture
                </h4>
                <p className="mb-3 text-sm text-muted">
                  {selectedProject.architecture.summary}
                </p>
                <ProjectArchitectureDiagram nodes={selectedProject.architecture.nodes} />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-paper/70 p-4">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-charcoal">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-border bg-paper/70 p-4">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <span className="font-mono text-xs text-muted">
                  {selectedProject.repoUrl
                    ? 'Public repository available'
                    : 'Add direct repository link in src/data/portfolio.ts when published'}
                </span>
                <a
                  href={selectedProject.repoUrl || socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                >
                  <span>
                    {selectedProject.repoUrl ? 'Open Repository' : 'View GitHub Profile'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
