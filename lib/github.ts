import { site } from '@/content/site';

const REPOS: { repo: string; name: string }[] = [
  { repo: 'Tender-ecommerce', name: 'Tender' },
  { repo: 'steepfell-e-commerce', name: 'Steepfell' },
  { repo: 'pillows', name: 'Kerim Pillows' },
  { repo: 'portfolio', name: 'This site' },
];

// Housekeeping commits don't say anything about the work.
const SKIP = /^(readme|merge|initial commit|update readme)/i;
const PREFIX = /^(feat|fix|chore|refactor|docs|style|perf|test|build|ci)(\([^)]*\))?!?:\s*/i;

export type Commit = { project: string; message: string; date: string; url: string };

type GitHubCommit = {
  html_url: string;
  commit: { message: string; author: { date: string } | null };
};

export async function getRecentCommits(limit = 4): Promise<Commit[]> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const perRepo = await Promise.all(
    REPOS.map(async ({ repo, name }) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${site.github.user}/${repo}/commits?per_page=8`, {
          headers,
          next: { revalidate: 3600 },
        });
        if (!res.ok) return [];
        const data = (await res.json()) as GitHubCommit[];
        return data.flatMap((c): Commit[] => {
          const message = c.commit.message.split('\n')[0].trim().replace(PREFIX, '');
          const date = c.commit.author?.date;
          if (!date || SKIP.test(message) || message.split(/\s+/).length < 3) return [];
          return [{ project: name, message: message[0].toUpperCase() + message.slice(1), date, url: c.html_url }];
        });
      } catch {
        return [];
      }
    }),
  );

  return perRepo
    .flat()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
