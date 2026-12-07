import Link from 'next/link';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import type { Project } from '@/content/projects';
import CopyButton from '@/components/ui/CopyButton';
import BrowserFrame from './BrowserFrame';
import Receipt from './Receipt';

export default function ProjectCase({ project, featured = false }: { project: Project; featured?: boolean }) {
  const titleId = `project-${project.slug}`;

  const underTheHood = project.underTheHood && (
    <div className="rounded-2xl border border-line bg-ink/40 p-5">
      <p className="eyebrow">Under the hood</p>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
        {project.underTheHood.map((line) => (
          <li key={line} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 rounded-full bg-signal" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      aria-labelledby={titleId}
      data-spotlight
      className="glass spotlight reveal rounded-[1.75rem] p-2.5 sm:p-3.5"
    >
      <div className={featured ? 'grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-8' : 'flex h-full flex-col gap-6'}>
        <div className="flex min-w-0 flex-col gap-4">
          <BrowserFrame
            host={project.host}
            screens={project.screens}
            sizes={featured ? '(min-width: 1024px) 680px, 95vw' : '(min-width: 768px) 580px, 95vw'}
          />
          {featured && <div className="hidden lg:block">{underTheHood}</div>}
        </div>

        <div className="flex min-w-0 flex-1 flex-col px-2.5 pb-3 sm:px-3 lg:py-3">
          <p className="font-mono text-xs text-faint">
            {project.kind} · {project.year}
          </p>
          <h3 id={titleId} className="display mt-3 text-[clamp(2rem,1.4rem+2vw,3rem)] font-bold leading-none text-fg">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{project.lede}</p>

          <Receipt rows={project.receipt} className="mt-6" />

          {featured && <div className="mt-6 lg:hidden">{underTheHood}</div>}

          {project.testCard && (
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              Try the checkout with Stripe’s test card
              <CopyButton
                value={project.testCard.replaceAll(' ', '')}
                label={`Copy test card number ${project.testCard}`}
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white/[0.04] px-2.5 py-1.5 font-mono text-[0.8125rem] text-fg transition-colors hover:bg-white/[0.08]"
              >
                {project.testCard}
              </CopyButton>
            </div>
          )}

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary min-h-10 px-4 py-2 text-sm">
              Live demo
              <LuArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">of {project.title} (opens in a new tab)</span>
            </a>
            <a href={project.links.source} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
              Source
              <LuArrowUpRight aria-hidden="true" className="size-3.5" />
              <span className="sr-only">code of {project.title} (opens in a new tab)</span>
            </a>
            {project.links.extra && (
              <a href={project.links.extra.href} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
                {project.links.extra.label}
                <LuArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            )}
            <Link href={`/work/${project.slug}`} className="text-link ml-auto text-sm">
              Case study
              <LuArrowRight aria-hidden="true" className="size-3.5" />
              <span className="sr-only">: {project.title}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
