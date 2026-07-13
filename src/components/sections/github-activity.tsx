import { Star, GitFork, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';

interface GhRepo {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

async function getRepos(username: string): Promise<GhRepo[] | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
      headers: { Accept: 'application/vnd.github+json' },
      // Revalidate hourly so the homepage doesn't hammer the (unauthenticated,
      // rate-limited) GitHub API on every request.
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as GhRepo[];
    return data.filter((r) => !r.name.endsWith('.github.io')).slice(0, 6);
  } catch {
    return null;
  }
}

export async function GithubActivity({ githubUrl }: { githubUrl: string }) {
  const username = githubUrl.replace(/\/$/, '').split('/').pop() ?? '';
  const repos = await getRepos(username);

  return (
    <Section
      id="github"
      eyebrow="Live from GitHub"
      title="Recent repositories"
      description="Pulled directly from the GitHub API on each build — nothing hand-maintained here."
    >
      {!repos || repos.length === 0 ? (
        <p className="rounded-md border border-dashed border-surface-border p-8 text-center text-[14px] text-paper-faint">
          Couldn&apos;t load repositories right now — visit the{' '}
          <a href={githubUrl} className="text-signal" target="_blank" rel="noopener noreferrer">
            GitHub profile
          </a>{' '}
          directly.
        </p>
      ) : (
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <RevealItem key={repo.name}>
              <Card>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-mono text-[13px] font-medium text-paper">{repo.name}</h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-paper-faint" aria-hidden />
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-paper-muted">
                      {repo.description ?? 'No description provided.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-2xs text-paper-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" aria-hidden /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" aria-hidden /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </Section>
  );
}
