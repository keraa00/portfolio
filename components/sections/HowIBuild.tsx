import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { principles } from '@/content/principles';
import SectionHeading from '@/components/ui/SectionHeading';

export default function HowIBuild() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="approach-title"
          eyebrow="How I build"
          title="Fast, accessible and careful with money."
          lede="Three habits that run through everything on this page, each with the receipts to back it up."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} data-spotlight className="glass spotlight reveal flex flex-col rounded-3xl p-6 md:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-faint">{p.label}</p>
              <div className="mt-6 flex min-h-[6.5rem] flex-col justify-end">
                {'value' in p.figure ? (
                  <>
                    <p className="display text-[clamp(2.25rem,1.6rem+1.8vw,3rem)] font-bold leading-none text-fg">{p.figure.value}</p>
                    <p className="mt-2 text-xs text-faint">{p.figure.caption}</p>
                  </>
                ) : (
                  <pre className="overflow-x-auto rounded-xl border border-line bg-ink/50 px-3.5 py-3 font-mono text-[0.75rem] leading-relaxed text-ice">
                    {p.figure.code.join('\n')}
                  </pre>
                )}
              </div>
              <h3 className="display mt-7 text-2xl font-bold text-fg">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.body}</p>
              <Link href={p.evidence.href} className="text-link mt-6 text-sm">
                {p.evidence.label}
                <LuArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
