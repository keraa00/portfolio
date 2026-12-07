import { LuArrowDown } from 'react-icons/lu';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { site } from '@/content/site';
import CopyButton from '@/components/ui/CopyButton';
import Magnetic from '@/components/ui/Magnetic';
import HeroStage from './HeroStage';
import LocalTime from './LocalTime';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-24 pb-14 md:pt-36 md:pb-20">
      <div aria-hidden="true" className="hero-grid absolute inset-x-0 top-0 -z-10 h-full" />

      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="relative z-10 min-w-0">
          <p
            className="fade-up glass inline-flex max-w-full items-center gap-2.5 rounded-full py-1.5 pl-2.5 pr-3.5 text-[0.8125rem] text-muted"
            style={delay(0)}
          >
            <span className="size-1.5 shrink-0 rounded-full bg-signal shadow-[0_0_10px_rgb(33_150_243/0.9)]" />
            <span className="truncate">
              <span className="text-fg">{site.jobTitle}</span> at {site.company.name}
              <span className="hidden text-faint sm:inline"> (formerly {site.company.formerly})</span>
            </span>
            <span aria-hidden="true" className="text-faint">
              ·
            </span>
            <span className="shrink-0">
              {site.city} <LocalTime className="text-fg" />
            </span>
          </p>

          <p className="eyebrow fade-up mt-8" style={delay(80)}>
            {site.name} · {site.role}
          </p>

          <h1
            id="hero-title"
            className="display mt-4 text-[clamp(2.4rem,0.9rem+5.6vw,5.1rem)] font-bold leading-[0.95] tracking-[-0.022em] text-fg lg:text-[clamp(3.4rem,0.4rem+4.6vw,4.9rem)]"
          >
            <span className="line-mask">
              <span style={delay(140)}>
                I build <span className="whitespace-nowrap">e-commerce,</span>
              </span>
            </span>
            <span className="line-mask">
              <span style={delay(230)}>from storefront</span>
            </span>
            <span className="line-mask">
              <span style={delay(320)}>
                to <span className="text-shimmer">payout.</span>
              </span>
            </span>
          </h1>

          <p className="fade-up mt-7 max-w-[35rem] text-[1.0625rem] leading-relaxed text-muted" style={delay(430)}>
            I’m a Shopify developer at <span className="text-fg">{site.company.name}</span> in {site.city},
            customising a suite of Shopify apps used by <span className="text-fg">120,000+ merchants</span>. On my own
            time I build complete commerce products, from fast storefronts to a multi-tenant platform that takes
            real Stripe payments.
          </p>

          <div className="fade-up mt-9 flex flex-wrap items-center gap-3" style={delay(530)}>
            <Magnetic>
              <a href="#work" className="btn btn-primary">
                See the work
                <LuArrowDown aria-hidden="true" className="size-4" />
              </a>
            </Magnetic>
            <CopyButton value={site.email} label={`Copy email address ${site.email}`} className="btn btn-glass font-mono text-[0.8125rem] font-medium">
              {site.email}
            </CopyButton>
            <div className="flex items-center gap-2">
              <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn">
                <SiGithub className="size-[1.1rem]" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn">
                <FaLinkedin className="size-[1.1rem]" />
              </a>
            </div>
          </div>
        </div>

        <div className="fade-up relative" style={delay(260)}>
          <HeroStage />
        </div>
      </div>
    </section>
  );
}
