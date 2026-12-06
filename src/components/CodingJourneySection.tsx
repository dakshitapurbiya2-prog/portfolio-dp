import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, GitBranch, Github, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface GitHubProfileData {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
}

export function CodingJourneySection() {
  const { codingJourney, socials } = PORTFOLIO_DATA;
  const [profile, setProfile] = useState<GitHubProfileData | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [fetchState, setFetchState] = useState<'loading' | 'loaded' | 'unavailable'>(
    'loading'
  );

  useEffect(() => {
    let active = true;
    const cacheKey = `dp-gh-snapshot-${socials.githubUsername}`;

    async function loadGitHubActivity() {
      try {
        const cachedRaw = window.sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            profile: GitHubProfileData;
            repos: GitHubRepo[];
          };
          if (active && cached.profile) {
            setProfile(cached.profile);
            setRepos(Array.isArray(cached.repos) ? cached.repos : []);
            setFetchState('loaded');
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${socials.githubUsername}`),
          fetch(
            `https://api.github.com/users/${socials.githubUsername}/repos?sort=updated&per_page=4`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const userData = (await userRes.json()) as GitHubProfileData;
        const repoData = (await reposRes.json()) as GitHubRepo[];
        const cleanRepos = Array.isArray(repoData) ? repoData : [];

        try {
          window.sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ profile: userData, repos: cleanRepos })
          );
        } catch {
          // Ignore sessionStorage errors
        }

        if (!active) return;
        setProfile(userData);
        setRepos(cleanRepos);
        setFetchState('loaded');
      } catch {
        if (active) setFetchState('unavailable');
      }
    }

    loadGitHubActivity();
    return () => {
      active = false;
    };
  }, [socials.githubUsername]);

  const iconForPlatform = (id: string) => {
    if (id === 'github') return Github;
    if (id === 'leetcode') return Code2;
    return Terminal;
  };

  return (
    <section
      id="coding-journey"
      className="border-b border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            label="Coding Journey"
            title={codingJourney.heading}
            description={codingJourney.description}
          />

          {/* Live Verified Coding Platform Links */}
          <div className="grid gap-6 md:grid-cols-3">
            {codingJourney.platforms.map((platform) => {
              const Icon = iconForPlatform(platform.id);
              return (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-card group flex flex-col justify-between rounded-2xl border border-border p-6 shadow-atelier"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-bronze/35 bg-bronze-soft text-bronze">
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze" />
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                      {platform.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-bronze">
                      {platform.handle}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted">
                    {platform.role}
                  </p>
                </a>
              );
            })}
          </div>

          {/* Real Live GitHub Activity (Only shown when real API data is available) */}
          <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <GitBranch className="h-4 w-4 text-bronze" />
                <h3 className="font-serif text-2xl text-ink">
                  Live GitHub Snapshot
                </h3>
              </div>

              {fetchState === 'loaded' && profile ? (
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-full border border-border bg-atelier px-3 py-1 text-ink-secondary">
                    Public Repositories:{' '}
                    <strong className="text-bronze">{profile.public_repos}</strong>
                  </span>
                  <span className="rounded-full border border-border bg-atelier px-3 py-1 text-ink-secondary">
                    Followers:{' '}
                    <strong className="text-ink">{profile.followers}</strong>
                  </span>
                </div>
              ) : (
                <span className="font-mono text-xs text-muted">
                  {fetchState === 'loading'
                    ? 'Fetching public GitHub repositories...'
                    : 'Live GitHub feed unavailable offline'}
                </span>
              )}
            </div>

            {fetchState === 'loaded' && repos.length > 0 ? (
              <div className="mt-6 space-y-5">
                {/* Verified Repository Language Distribution */}
                {(() => {
                  const counts = repos.reduce<Record<string, number>>((acc, repo) => {
                    const lang = repo.language;
                    if (lang) acc[lang] = (acc[lang] ?? 0) + 1;
                    return acc;
                  }, {});
                  const entries = Object.entries(counts);
                  const total = entries.reduce((sum, [, count]) => sum + count, 0);
                  if (entries.length === 0 || total === 0) return null;

                  return (
                    <div className="rounded-xl border border-border bg-atelier/60 p-4">
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="uppercase tracking-wider text-muted">
                          Detected Repository Languages
                        </span>
                        <span className="text-steel">
                          Across {repos.length} recent public repo{repos.length > 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="flex h-2 overflow-hidden rounded-full bg-elevated">
                        {entries.map(([lang, count], idx) => (
                          <div
                            key={lang}
                            title={`${lang}: ${count} repo${count > 1 ? 's' : ''}`}
                            style={{ width: `${(count / total) * 100}%` }}
                            className={
                              idx % 3 === 0
                                ? 'bg-bronze'
                                : idx % 3 === 1
                                  ? 'bg-steel'
                                  : 'bg-bronze-light'
                            }
                          />
                        ))}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-ink-secondary">
                        {entries.map(([lang, count], idx) => (
                          <span key={lang} className="inline-flex items-center gap-1.5">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                idx % 3 === 0
                                  ? 'bg-bronze'
                                  : idx % 3 === 1
                                    ? 'bg-steel'
                                    : 'bg-bronze-light'
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {lang} ({count})
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                <div className="grid gap-4 sm:grid-cols-2">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-border bg-atelier/80 p-4 transition-colors hover:border-bronze/60"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-medium text-ink group-hover:text-bronze">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-bronze" />
                      </div>
                      {repo.description ? (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                          {repo.description}
                        </p>
                      ) : null}
                      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-steel">
                        <span>{repo.language ?? 'Repository'}</span>
                        <span>
                          Updated {new Date(repo.updated_at).toLocaleDateString()}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
                <p>
                  Only verified public activity is rendered here—visit my live GitHub, LeetCode, or HackerRank profiles directly above to inspect submissions and repositories.
                </p>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-bronze hover:underline"
                >
                  <span>Open GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
