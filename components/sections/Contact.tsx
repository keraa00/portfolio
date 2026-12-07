import { LuArrowUpRight } from 'react-icons/lu';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { site } from '@/content/site';
import CopyButton from '@/components/ui/CopyButton';
import Magnetic from '@/components/ui/Magnetic';
import LocalTime from '@/components/hero/LocalTime';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <div className="glass reveal relative overflow-hidden rounded-[2.25rem] px-6 py-14 sm:px-10 md:px-16 md:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(33_150_243/0.4),transparent)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 -left-24 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(166_225_255/0.14),transparent)]"
          />

          <p className="eyebrow">Contact</p>
          <h2
            id="contact-title"
            className="display mt-5 max-w-[15ch] text-[clamp(2.4rem,1rem+4.6vw,4.75rem)] font-bold leading-[0.96] text-fg"
          >
            Have a store, an app or a product in mind?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Whether it’s a Shopify customisation, a new storefront or a full product, tell me about it. I’m in{' '}
            {site.city} on Central European Time, and I work in {site.spokenLanguages.map((l) => l.name).join(' and ')}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <CopyButton
                value={site.email}
                label={`Copy email address ${site.email}`}
                className="btn btn-primary min-h-14 px-6 font-mono text-[0.9375rem] font-medium"
              >
                {site.email}
              </CopyButton>
            </Magnetic>
            <a href={`mailto:${site.email}`} className="btn btn-glass">
              Write an email
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              <FaLinkedin aria-hidden="true" className="size-4" />
              LinkedIn
            </a>
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              <SiGithub aria-hidden="true" className="size-4" />
              GitHub
            </a>
          </div>

          <div className="mt-14 grid gap-4 border-t border-line pt-8 text-sm text-muted sm:grid-cols-2">
            <p>
              It’s <LocalTime className="text-fg" /> in {site.city} right now.
            </p>
            <p className="sm:text-right">Want my CV? Send me a message and I’ll share it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
