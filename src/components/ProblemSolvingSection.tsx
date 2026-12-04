import { ArrowUpRight, Code2, Github, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const PLACEHOLDER_WEEKS = 20;
const DAYS_PER_WEEK = 7;

export function ProblemSolvingSection() {
  const { problemSolving, socials } = PORTFOLIO_DATA;
  const { activity } = problemSolving;

  const platforms = [
    {
      name: 'GitHub',
      url: socials.github,
      handle: 'dakshitapurbiya2-prog',
      status: 'Active profile',
      icon: Github,
    },
    {
      name: 'LeetCode',
      url: socials.leetcode,
      handle: socials.leetcode ? 'View profile' : 'Profile URL pending',
      status: socials.leetcode
        ? 'Connected'
        : 'Editable in src/data/portfolio.ts',
      icon: Code2,
    },
    {
      name: 'HackerRank',
      url: socials.hackerrank,
      handle: socials.hackerrank ? 'View profile' : 'Profile URL pending',
      status: socials.hackerrank
        ? 'Connected'
        : 'Editable in src/data/portfolio.ts',
      icon: Terminal,
    },
  ];

  return (
    <section
      id="problem-solving"
      className="border-b border-border bg-surface/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="04"
          label="Problem Solving"
          title={problemSolving.heading}
          description={problemSolving.description}
        />

        {/* Platform Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isLinked = Boolean(platform.url);

            if (isLinked) {
              return (
                <a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spotlight-card group flex flex-col justify-between rounded-xl border border-border p-6 shadow-card transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-ink">
                      <Icon className="h-4 w-4 text-accent" />
                      <span className="font-medium">{platform.name}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <div className="mt-5">
                    <div className="font-mono text-sm text-charcoal">
                      {platform.handle}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-accent">
                      {platform.status}
                    </div>
                  </div>
                </a>
              );
            }

            return (
              <div
                key={platform.name}
                className="flex flex-col justify-between rounded-xl border border-dashed border-border bg-surface/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-ink">
                    <Icon className="h-4 w-4 text-muted" />
                    <span className="font-medium">{platform.name}</span>
                  </div>
                  <span className="rounded border border-border bg-elevated px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    Editable
                  </span>
                </div>
                <div className="mt-5">
                  <div className="font-mono text-sm text-charcoal">
                    {platform.handle}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-muted">
                    {platform.status}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coding Activity Template */}
        <div className="spotlight-card mt-8 rounded-xl border border-border p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <h3 className="text-base font-medium text-ink">
                Coding Activity &amp; Practice Log
              </h3>
              <p className="mt-1 text-xs text-muted">
                Structured placeholder section — ready for real metrics as they are recorded.
              </p>
            </div>
            <span className="rounded-full border border-border bg-elevated px-3 py-1 font-mono text-[11px] text-muted">
              No fabricated statistics
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-paper/75 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Problems Solved
              </div>
              <div className="mt-2 font-mono text-sm font-medium text-charcoal">
                {activity.problemsSolved}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-paper/75 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Languages Practiced
              </div>
              <div className="mt-2 font-mono text-sm font-medium text-charcoal">
                {activity.languagesPracticed}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-paper/75 p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Coding Achievements
              </div>
              <div className="mt-2 font-mono text-sm font-medium text-charcoal">
                {activity.codingAchievements}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-border bg-paper/65 p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-charcoal">
                GitHub Contribution Activity
              </span>
              <span className="font-mono text-[11px] text-muted">
                {activity.githubActivityNote}
              </span>
            </div>

            <div
              className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-1"
              aria-label="Placeholder GitHub contribution grid"
            >
              {Array.from({ length: PLACEHOLDER_WEEKS * DAYS_PER_WEEK }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-3 w-3 rounded-[2px] border border-border bg-surface"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
