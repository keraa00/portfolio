import { LuArrowUpRight } from 'react-icons/lu';
import { moreBuilds } from '@/content/projects';

export default function MoreBuilds() {
  return (
    <div className="mt-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">More builds</p>
          <h3 className="display mt-3 text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-bold leading-tight text-fg">
            Tools, experiments and earlier work
          </h3>
        </div>
        <a href="https://github.com/keraa00?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-link text-sm">
          All repositories
          <LuArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {moreBuilds.map((build) => (
          <li key={build.title} data-spotlight className="glass spotlight reveal flex flex-col rounded-3xl p-6 md:p-7">
            <p className="font-mono text-xs text-faint">
              {build.kind} · {build.year}
            </p>
            <h4 className="display mt-3 text-2xl font-bold leading-tight text-fg">{build.title}</h4>
            <p className="mt-1 text-sm text-ice">{build.summary}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{build.detail}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
              <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
                {build.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
              {build.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
                  {link.label}
                  <LuArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">for {build.title} (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
