import { LuArrowUpRight } from 'react-icons/lu';
import { site } from '@/content/site';
import { getRecentCommits } from '@/lib/github';

const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: site.timeZone });

/** The latest commits across my project repos, refreshed hourly from the GitHub API. */
export default async function RecentlyShipped() {
  const commits = await getRecentCommits(4);
  if (commits.length === 0) return null;

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">Recently shipped</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-faint">
          <span className="size-1.5 rounded-full bg-paid shadow-[0_0_8px_rgb(70_214_155/0.8)]" />
          From GitHub
        </span>
      </div>
      <ol className="mt-5 space-y-5">
        {commits.map((commit) => (
          <li key={commit.url} className="relative pl-5">
            <span aria-hidden="true" className="absolute left-0 top-[0.45rem] size-1.5 rounded-full bg-signal" />
            <p className="font-mono text-[0.6875rem] text-faint">
              <span className="text-ice">{commit.project}</span> · <time dateTime={commit.date}>{dayMonth.format(new Date(commit.date))}</time>
            </p>
            <a href={commit.url} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm leading-snug text-fg hover:text-ice">
              {commit.message}
            </a>
          </li>
        ))}
      </ol>
      <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="text-link mt-6 text-sm">
        All activity on GitHub
        <LuArrowUpRight aria-hidden="true" className="size-3.5" />
      </a>
    </div>
  );
}
