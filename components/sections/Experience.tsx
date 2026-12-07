import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { experience } from '@/content/experience';
import { projects } from '@/content/projects';
import SectionHeading from '@/components/ui/SectionHeading';
import RecentlyShipped from './RecentlyShipped';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Inside the Shopify ecosystem since 2024."
          lede="By day I make Shopify apps work for real stores. Before that, two internships showed me how engineering teams ship."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_21rem] lg:gap-10">
          <ol className="timeline relative space-y-6">
            {experience.map((job, index) => (
              <li key={job.company} className="reveal relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-7 grid size-[1.4rem] place-items-center rounded-full border ${
                    index === 0 ? 'border-signal/60 bg-signal/15' : 'border-line-strong bg-ink-2'
                  }`}
                >
                  <span className={`size-2 rounded-full ${index === 0 ? 'bg-signal shadow-[0_0_10px_rgb(33_150_243/0.9)]' : 'bg-faint'}`} />
                </span>

                <article data-spotlight className="glass spotlight rounded-3xl p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p className="font-mono text-xs text-faint">
                      {job.start} – {job.end} · {job.location}
                    </p>
                    {job.end === 'Present' && (
                      <span className="rounded-full border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-ice">
                        Current role
                      </span>
                    )}
                  </div>
                  <h3 className="display mt-3 text-2xl font-bold leading-tight text-fg md:text-[1.75rem]">{job.role}</h3>
                  <p className="mt-1 text-muted">
                    <span className="text-fg">{job.company}</span>
                    {job.companyNote && <span className="text-faint"> · {job.companyNote}</span>}
                  </p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>

                  {job.highlights.length > 0 && (
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {job.highlights.map((h) => (
                        <li key={h.lead} className="rounded-2xl border border-line bg-ink/35 p-4">
                          <p className="display text-lg font-semibold text-fg">{h.lead}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Skills used">
                    {job.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>

          <aside className="grid gap-6 lg:sticky lg:top-24" aria-label="Side projects and recent activity">
            <div className="glass rounded-3xl p-6">
              <p className="eyebrow">On the side</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Complete commerce products I build outside work, each with its own case study.
              </p>
              <ul className="mt-4 divide-y divide-line">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className="group flex items-center justify-between gap-3 py-3">
                      <span>
                        <span className="block font-medium text-fg group-hover:text-ice">{p.title}</span>
                        <span className="block font-mono text-[0.6875rem] text-faint">
                          {p.kind} · {p.year}
                        </span>
                      </span>
                      <LuArrowRight aria-hidden="true" className="size-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ice" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <RecentlyShipped />
          </aside>
        </div>
      </div>
    </section>
  );
}
