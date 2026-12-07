import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import { getProject, projects, type CaseSection } from '@/content/projects';
import CopyButton from '@/components/ui/CopyButton';
import BrowserFrame from '@/components/sections/BrowserFrame';
import Receipt from '@/components/sections/Receipt';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title}: ${project.kind}`;
  return {
    title,
    description: project.lede,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: 'article', url: `/work/${project.slug}`, title, description: project.lede },
    twitter: { card: 'summary_large_image', title, description: project.lede },
  };
}

function Section({ section }: { section: CaseSection }) {
  return (
    <section className="reveal grid grid-cols-1 gap-6 border-t border-line pt-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
      <div>
        <h2 className="display text-2xl font-bold text-fg md:text-3xl">{section.title}</h2>
        {'intro' in section && section.intro && <p className="mt-3 text-sm leading-relaxed text-muted">{section.intro}</p>}
      </div>

      {section.kind === 'groups' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {section.groups.map((group) => (
            <div key={group.title} data-spotlight className="glass spotlight rounded-3xl p-6">
              <h3 className="display text-lg font-bold text-fg">{group.title}</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 rounded-full bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {section.kind === 'list' && (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3 rounded-2xl border border-line bg-white/[0.025] p-5 text-[0.9375rem] leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-signal" />
              {item}
            </li>
          ))}
        </ul>
      )}

      {section.kind === 'table' && (
        <div className="min-w-0">
          <div className="glass overflow-x-auto rounded-3xl">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-faint">
                  {section.columns.map((column) => (
                    <th key={column} scope="col" className="px-5 py-4 font-medium">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {section.rows.map(([page, ...cells]) => (
                  <tr key={page} className="border-b border-line last:border-0">
                    <th scope="row" className="px-5 py-3.5 font-medium text-fg">
                      {page}
                    </th>
                    {cells.map((cell, i) => (
                      <td key={i} className="px-5 py-3.5 font-mono text-muted">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.note && <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{section.note}</p>}
        </div>
      )}
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="pt-24 md:pt-32">
      <div className="container-x">
        <Link href="/#work" className="text-link fade-up text-sm">
          <LuArrowLeft aria-hidden="true" className="size-3.5" />
          All work
        </Link>

        <header className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
          <div className="min-w-0">
            <p className="eyebrow fade-up" style={{ '--d': '60ms' } as React.CSSProperties}>
              {project.kind} · {project.year}
            </p>
            <h1
              className="display fade-up mt-4 text-[clamp(3rem,1.4rem+6vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.022em] text-fg"
              style={{ '--d': '120ms' } as React.CSSProperties}
            >
              {project.title}
            </h1>
            <p className="fade-up mt-5 text-xl text-ice" style={{ '--d': '180ms' } as React.CSSProperties}>
              {project.tagline}
            </p>
            <p className="fade-up mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ '--d': '240ms' } as React.CSSProperties}>
              {project.lede}
            </p>
          </div>

          <div className="fade-up flex flex-col gap-3" style={{ '--d': '300ms' } as React.CSSProperties}>
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Open the live demo
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a href={project.links.source} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              Read the source
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            {project.links.extra && (
              <a href={project.links.extra.href} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                {project.links.extra.label}
                <LuArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </header>

        <div className="fade-up mt-14 glass rounded-[2rem] p-2.5 sm:p-3.5" style={{ '--d': '360ms' } as React.CSSProperties}>
          <BrowserFrame host={project.host} screens={project.screens} sizes="(min-width: 1280px) 1200px, 95vw" />
        </div>

        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14" aria-label="At a glance">
          <div className="reveal">
            <p className="eyebrow">At a glance</p>
            <Receipt rows={project.receipt} className="mt-5" />
            {project.testCard && (
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
                Try the checkout with Stripe’s test card, any future expiry and any CVC
                <CopyButton
                  value={project.testCard.replaceAll(' ', '')}
                  label={`Copy test card number ${project.testCard}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white/[0.04] px-2.5 py-1.5 font-mono text-[0.8125rem] text-fg transition-colors hover:bg-white/[0.08]"
                >
                  {project.testCard}
                </CopyButton>
              </div>
            )}
          </div>
          <div className="reveal">
            <p className="eyebrow">Built with</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line bg-white/[0.03] px-3.5 py-2 text-sm text-fg">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-20 grid grid-cols-1 gap-16">
          {project.caseStudy.map((section) => (
            <Section key={section.title} section={section} />
          ))}
        </div>

        <nav aria-label="Next project" className="mt-24 mb-8">
          <Link
            href={`/work/${next.slug}`}
            data-spotlight
            className="glass spotlight group flex flex-wrap items-center justify-between gap-6 rounded-[2rem] p-8 md:p-10"
          >
            <span>
              <span className="eyebrow block">Next project</span>
              <span className="display mt-3 block text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] font-bold leading-none text-fg">
                {next.title}
              </span>
              <span className="mt-3 block text-muted">{next.tagline}</span>
            </span>
            <span className="grid size-14 place-items-center rounded-full bg-gradient-to-b from-[#1d74d8] to-[#1563c4] text-white transition-transform duration-300 group-hover:translate-x-1">
              <LuArrowRight aria-hidden="true" className="size-6" />
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
