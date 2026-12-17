import Link from 'next/link';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { stackGroups } from '@/content/stack';
import SectionHeading from '@/components/ui/SectionHeading';
import { StackIcon } from '@/components/ui/StackSprite';

const projectTitle = Object.fromEntries(projects.map((p) => [p.slug, p.title]));

export default function Stack() {
  const languages = site.spokenLanguages.map((l) => l.name).join(' and ');

  return (
    <section id="stack" aria-labelledby="stack-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="stack-title"
          eyebrow="Stack"
          title="What I work with, grouped by job."
          lede={`Each group links to the projects where you can see it in use. I work in ${languages}, and at Circeus I support merchants across time zones.`}
        />

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((group) => (
            <li
              key={group.title}
              data-spotlight
              className={`glass spotlight reveal flex flex-col rounded-3xl p-6 md:p-7 ${group.wide ? 'md:col-span-2' : ''}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3 className="display flex items-center gap-2.5 text-xl font-bold text-fg">
                  {group.icon && <StackIcon icon={group.icon} className="size-5" />}
                  {group.title}
                </h3>
                {group.note && <p className="font-mono text-[0.6875rem] text-faint">{group.note}</p>}
              </div>

              {group.description && <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{group.description}</p>}

              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} tools`}>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                      group.wide ? 'border-signal/30 bg-signal/10 text-fg' : 'border-line bg-white/[0.03] text-muted'
                    }`}
                  >
                    {item.icon && <StackIcon icon={item.icon} className="size-3.5" />}
                    {item.name}
                  </li>
                ))}
              </ul>

              {group.usedIn && group.usedIn.length > 0 && (
                <p className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-6 text-sm">
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-faint">Used in</span>
                  {group.usedIn.map((slug) => (
                    <Link key={slug} href={`/work/${slug}`} className="text-link">
                      {projectTitle[slug]}
                    </Link>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
