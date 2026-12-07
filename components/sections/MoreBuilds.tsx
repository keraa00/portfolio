import { LuArrowUpRight, LuPlus } from 'react-icons/lu';
import { moreBuilds } from '@/content/projects';

export default function MoreBuilds() {
  return (
    <div className="reveal mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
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

      <ul className="mt-8 border-t border-line">
        {moreBuilds.map((build) => (
          <li key={build.title} className="border-b border-line">
            <details className="build group">
              <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 transition-colors hover:text-ice md:grid-cols-[14rem_minmax(0,1fr)_9rem_3rem_auto]">
                <span className="display text-xl font-semibold text-fg md:text-2xl">{build.title}</span>
                <span className="col-span-2 row-start-2 text-sm text-muted md:col-span-1 md:row-start-auto md:text-base">
                  {build.summary}
                </span>
                <span className="hidden font-mono text-xs text-faint md:block">{build.kind}</span>
                <span className="hidden font-mono text-xs text-faint tabular-nums md:block">{build.year}</span>
                <span className="col-start-2 row-start-1 grid size-8 place-items-center rounded-full border border-line text-muted md:col-start-auto md:row-start-auto">
                  <LuPlus aria-hidden="true" className="build__icon size-4 transition-transform duration-300" />
                </span>
              </summary>
              <div className="grid grid-cols-1 gap-4 pb-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-x-6">
                <p className="font-mono text-xs text-faint md:hidden">
                  {build.kind} · {build.year}
                </p>
                <div className="hidden md:block" />
                <div className="max-w-2xl">
                  <p className="leading-relaxed text-muted">{build.detail}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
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
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
