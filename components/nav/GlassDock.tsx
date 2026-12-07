'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/content/site';

type SectionId = (typeof navLinks)[number]['id'];

/**
 * The liquid-glass dock: pinned to the top on desktop, to the bottom on phones.
 * A glass pill slides under whichever section is in the middle of the screen.
 */
export default function GlassDock() {
  const onHome = usePathname() === '/';
  const prefix = onHome ? '' : '/';
  const [observed, setObserved] = useState<SectionId | null>(null);
  const active = onHome ? observed : null;
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
  const placed = useRef(false);

  // Track the section crossing the middle band of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const ids = navLinks.map((l) => l.id);
    const inBand = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) inBand.set(entry.target.id, entry.isIntersecting);
        setObserved(ids.find((id) => inBand.get(id)) ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [onHome]);

  // Move the pill without re-rendering: write straight to its style.
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;

    const place = () => {
      const link = active ? linkRefs.current[active] : null;
      if (!link) {
        pill.style.opacity = '0';
        return;
      }
      if (!placed.current) {
        // First placement: jump into position, then animate from there on.
        pill.style.transition = 'none';
        requestAnimationFrame(() => {
          pill.style.transition = '';
        });
        placed.current = true;
      }
      pill.style.opacity = '1';
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translateX(${link.offsetLeft}px)`;
    };

    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <nav
      aria-label="Primary"
      className="fixed left-1/2 z-50 -translate-x-1/2 bottom-[calc(env(safe-area-inset-bottom,0px)+0.875rem)] md:top-4 md:bottom-auto"
    >
      <div className="glass glass-dock flex items-center gap-1 rounded-full p-1.5">
        <Link
          href={onHome ? '#top' : '/'}
          aria-label="Kerim Smajlović, back to the top"
          className="display hidden size-9 place-items-center rounded-full bg-gradient-to-b from-[#2a8af0] to-[#1257b5] text-[0.9rem] font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] md:grid"
        >
          KS
        </Link>
        <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px bg-line-strong md:block" />

        <div className="relative flex items-center">
          <span
            ref={pillRef}
            aria-hidden="true"
            className="dock-pill absolute inset-y-0 left-0 rounded-full opacity-0"
          />
          {navLinks.map((link) => (
            <Link
              key={link.id}
              ref={(el) => {
                linkRefs.current[link.id] = el;
              }}
              href={`${prefix}#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className="relative z-10 rounded-full px-3 py-2 text-[0.8125rem] font-medium text-muted transition-colors duration-200 hover:text-fg aria-[current=true]:text-fg sm:px-3.5 md:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px bg-line-strong md:block" />
        <Link
          href={`${prefix}#contact`}
          className="hidden rounded-full bg-gradient-to-b from-[#1d74d8] to-[#1563c4] px-4 py-2 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] transition-shadow hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.4),0_8px_24px_-6px_rgb(33_150_243/0.8)] md:inline-flex"
        >
          Let’s talk
        </Link>
      </div>
    </nav>
  );
}
