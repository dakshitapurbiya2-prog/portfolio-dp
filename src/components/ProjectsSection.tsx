import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Layers,
  Users,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { BlueprintLensCover } from './BlueprintLensCover';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { ProjectMockupPreview } from './ProjectMockupPreview';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type VisualTab = 'cover' | 'mockup' | 'architecture';

interface ProjectsSectionProps {
  inspectedProjectId: string | null;
  onInspectProject: (projectId: string | null) => void;
}

export function ProjectsSection({
  inspectedProjectId,
  onInspectProject,
}: ProjectsSectionProps) {
  const { projects, socials } = PORTFOLIO_DATA;
  const [activeVisualTabs, setActiveVisualTabs] = useState<Record<string, VisualTab>>({
    'geolens-ai': 'cover',
    'jan-adhikar': 'cover',
    'student-insight': 'cover',
  });

  const modalProject: ProjectItem | null =
    projects.find((p) => p.id === inspectedProjectId) ?? null;

  useEffect(() => {
    if (!modalProject) return;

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
  }, [modalProject, onInspectProject]);

  const setTab = (projectId: string, tab: VisualTab) => {
    setActiveVisualTabs((prev) => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section id="projects" className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            label="Selected Case Studies"
            title="Projects engineered for real-world challenges."
            description="Each case study pairs problem framing and system architecture with bespoke cover art and clearly labelled illustrative UI mockups."
          />

          <div className="space-y-16">
            {projects.map((project) => {
              const activeTab = activeVisualTabs[project.id] ?? 'cover';

              return (
                <article
                  key={project.id}
                  id={`project-${project.id}`}
                  className="atelier-plate relative overflow-hidden border border-border shadow-atelier"
                >
                  {/* Monumental Editorial Numeral Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-16 z-0 hidden select-none font-serif text-[7.5rem] font-semibold leading-none text-bronze/[0.045] lg:block"
                  >
                    {project.number}
                  </span>

                  {/* Exhibition Index Header Bar */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-border bg-surface/85 px-6 py-4 sm:px-8">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="text-bronze">PLATE {project.number}</span>
                      <span className="text-border" aria-hidden="true">
                        /
                      </span>
                      <span className="text-ink-secondary">{project.context}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                      <span className="text-steel">{project.domain}</span>
                      <span className="text-border" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-bronze">
                        <Users className="h-3 w-3" />
                        <span>{project.team}</span>
                      </span>
                    </div>
                  </div>

                  {/* Interactive Visual Stage: Optical Blueprint X-Ray Cover / Sandbox / Architecture */}
                  <div className="relative z-10 border-b border-border bg-atelier/75 px-6 py-6 sm:px-8">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div
                        className="grid w-full grid-cols-3 gap-1 border border-border bg-surface p-1 sm:inline-flex sm:w-auto"
                        role="tablist"
                        aria-label={`${project.title} visual views`}
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'cover'}
                          onClick={() => setTab(project.id, 'cover')}
                          className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-1.5 font-mono text-[11px] transition-colors sm:px-3.5 sm:text-xs ${
                            activeTab === 'cover'
                              ? 'bg-bronze font-medium text-atelier'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          <ImageIcon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                          <span className="sm:hidden">Cover</span>
                          <span className="hidden sm:inline">Cover Visual</span>
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'mockup'}
                          onClick={() => setTab(project.id, 'mockup')}
                          className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-1.5 font-mono text-[11px] transition-colors sm:px-3.5 sm:text-xs ${
                            activeTab === 'mockup'
                              ? 'bg-bronze font-medium text-atelier'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          <Eye className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                          <span className="sm:hidden">Sandbox</span>
                          <span className="hidden sm:inline">Interactive Sandbox</span>
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'architecture'}
                          onClick={() => setTab(project.id, 'architecture')}
                          className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-1.5 font-mono text-[11px] transition-colors sm:px-3.5 sm:text-xs ${
                            activeTab === 'architecture'
                              ? 'bg-bronze font-medium text-atelier'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          <Layers className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                          <span className="sm:hidden">Arch</span>
                          <span className="hidden sm:inline">Architecture</span>
                        </button>
                      </div>

                      <span className="font-mono text-[11px] text-muted">
                        My Contribution:{' '}
                        <span className="text-ink">{project.contribution}</span>
                      </span>
                    </div>

                    {activeTab === 'cover' ? (
                      <BlueprintLensCover
                        project={project}
                        onOpenSandbox={() => setTab(project.id, 'mockup')}
                      />
                    ) : activeTab === 'mockup' ? (
                      <ProjectMockupPreview projectId={project.id} />
                    ) : (
                      <ProjectArchitectureDiagram nodes={project.architecture.nodes} />
                    )}
                  </div>

                  {/* Editorial Case Study Details */}
                  <div className="p-6 sm:p-8">
                    <div className="grid gap-8 lg:grid-cols-12">
                      <div className="space-y-6 lg:col-span-7">
                        <div>
                          <h3 className="font-serif text-3xl font-medium text-ink">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                            {project.description}
                          </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="border-l-2 border-steel/60 bg-atelier/70 p-4">
                            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
                              Problem Statement
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                              {project.problemStatement}
                            </p>
                          </div>

                          <div className="border-l-2 border-bronze/75 bg-atelier/70 p-4">
                            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
                              Solution
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        <div>
                          <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                            Technology Stack
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-border bg-elevated px-3 py-1 font-mono text-xs text-ink-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between border border-border bg-atelier/65 p-5 lg:col-span-5">
                        <div>
                          <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bronze">
                            Key Capabilities
                          </h4>
                          <ul className="space-y-3">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2.5 text-sm text-ink-secondary"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                                  aria-hidden="true"
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                          <button
                            type="button"
                            onClick={() => onInspectProject(project.id)}
                            className="inline-flex items-center gap-2 border border-bronze/55 bg-bronze-soft px-4 py-2 font-mono text-xs text-ink transition-colors hover:bg-bronze hover:text-atelier"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            <span>Full Case Study</span>
                          </button>

                          <a
                            href={project.repoUrl || socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-bronze"
                          >
                            <span>
                              {project.repoUrl ? 'Repository' : 'GitHub Profile'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Full Case Study Modal */}
      {modalProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => onInspectProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-atelier sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-bronze">
                  CASE {modalProject.number} · {modalProject.context} · {modalProject.team}
                </div>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl"
                >
                  {modalProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onInspectProject(null)}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-atelier text-ink-secondary transition-colors hover:border-bronze hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-border bg-[#080B10]">
                <img
                  src={modalProject.coverImage}
                  alt={modalProject.coverAlt}
                  className="aspect-[16/7] w-full object-cover"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-atelier p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-steel">
                    Problem Statement
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {modalProject.problemStatement}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-atelier p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-bronze">
                    Solution &amp; Contribution
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {modalProject.solution}
                  </p>
                  <p className="mt-2 font-mono text-xs text-bronze">
                    Contribution: {modalProject.contribution}
                  </p>
                </div>
              </div>

              <ProjectMockupPreview projectId={modalProject.id} />

              <ProjectArchitectureDiagram nodes={modalProject.architecture.nodes} />

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <span className="font-mono text-xs text-muted">
                  {modalProject.repoUrl
                    ? 'Direct project repository linked'
                    : 'Project source & updates maintained via GitHub'}
                </span>
                <a
                  href={modalProject.repoUrl || socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-2.5 text-sm font-semibold text-atelier transition-colors hover:bg-bronze-light"
                >
                  <span>
                    {modalProject.repoUrl ? 'Open Repository' : 'View GitHub Profile'}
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
