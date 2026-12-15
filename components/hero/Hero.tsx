import { LuArrowDown } from 'react-icons/lu';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { heroCallouts, site } from '@/content/site';
import CopyButton from '@/components/ui/CopyButton';
import Magnetic from '@/components/ui/Magnetic';
import HeroStage from './HeroStage';
import LocalTime from './LocalTime';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

function Callout({ value, label, align = 'left' }: { value: string; label: string; align?: 'left' | 'right' | 'center' }) {
  const alignment = { left: 'items-start text-left', right: 'items-end text-right', center: 'items-center text-center' }[align];
  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      <dt className="max-w-[13rem] text-sm leading-snug text-muted">{label}</dt>
      {/* The short glowing rule above the number is drawn by ::before, keeping the <dl> markup valid. */}
      <dd
        className={`display order-first flex flex-col text-[clamp(1.75rem,1.2rem+1.6vw,2.6rem)] font-bold leading-none text-fg before:mb-3 before:h-px before:w-8 before:bg-signal before:shadow-[0_0_10px_rgb(33_150_243/0.9)] ${
          { left: 'items-start', right: 'items-end', center: 'items-center' }[align]
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function Hero() {
  const wordmark = site.firstName.toUpperCase();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-24 pb-16 md:pt-28 md:pb-24">
      <div className="container-x flex flex-col items-center text-center">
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

        {/* The poster, with the two numbers pinned either side of the portrait on wide screens. */}
        <div className="relative mt-6 w-full">
          <HeroStage wordmark={wordmark} />
          <dl className="pointer-events-none absolute inset-x-0 bottom-[18%] z-20 hidden justify-between lg:flex">
            <Callout {...heroCallouts[0]} align="left" />
            <Callout {...heroCallouts[1]} align="right" />
          </dl>
        </div>
        <dl className="mt-2 grid w-full max-w-md grid-cols-2 gap-6 lg:hidden">
          {heroCallouts.map((callout) => (
            <Callout key={callout.label} {...callout} align="center" />
          ))}
        </dl>

        <p className="fade-up mt-6 text-sm text-ice" style={delay(380)}>
          {site.name}, full-stack & Shopify developer
        </p>
        <h1
          id="hero-title"
          className="display mt-3 text-[clamp(2.1rem,1.2rem+3.4vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.02em] text-fg"
        >
          <span className="line-mask">
            <span style={delay(440)}>
              I build <span className="whitespace-nowrap">e-commerce,</span>
            </span>
          </span>
          <span className="line-mask">
            <span style={delay(520)}>
              from storefront to <span className="text-shimmer">payout.</span>
            </span>
          </span>
        </h1>

        <p className="fade-up mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted" style={delay(600)}>
          I’m a Shopify developer at <span className="text-fg">{site.company.name}</span> in {site.city}, customising a
          suite of Shopify apps used by <span className="text-fg">120,000+ merchants</span>. On my own time I build
          complete commerce products, from fast storefronts to a multi-tenant platform that takes real Stripe payments.
        </p>

        <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3" style={delay(680)}>
          <Magnetic>
            <a href="#work" className="btn btn-primary">
              See the work
              <LuArrowDown aria-hidden="true" className="size-4" />
            </a>
          </Magnetic>
          <CopyButton
            value={site.email}
            label={`Copy email address ${site.email}`}
            className="btn btn-glass font-mono text-[0.8125rem] font-medium"
          >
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
    </section>
  );
}
