'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type Toast = {
  status: string;
  initials: string;
  tint: string;
  title: string;
  meta: string;
  amount: string;
};

// Real demo orders from Tender's stores. Index 2 shows first, then the commission on it.
const TOASTS: Toast[] = [
  { status: 'New order · Paid', initials: 'HC', tint: '#6b4428', title: 'Kenya Nyeri AA', meta: 'Halden Coffee Roasters', amount: 'A$25.00' },
  { status: 'New order · Paid', initials: 'NS', tint: '#1f5c55', title: 'Wool Watch Cap', meta: 'Nordhavn Supply', amount: '$34.00' },
  { status: 'New order · Paid', initials: 'RC', tint: '#bf5f3a', title: 'Pour-Over Coffee Set', meta: 'Rosewater Ceramics', amount: '€89.00' },
  { status: 'Commission collected', initials: '5%', tint: '#1769cc', title: 'Platform fee on €89.00', meta: 'Stripe Connect application fee', amount: '€4.45' },
];

/*
  Each toast sits in a slot: 0 is the front card, 1 and 2 peek out behind it,
  3 has just left. Between ticks the departed card is "staged" below the stack,
  so on the next tick it slides up into the front instead of back through the pile.
*/
const SLOTS = [
  { transform: 'translateY(0) scale(1)', opacity: 1 },
  { transform: 'translateY(-15px) scale(0.945)', opacity: 0.6 },
  { transform: 'translateY(-30px) scale(0.89)', opacity: 0.3 },
  { transform: 'translateY(-50px) scale(0.84)', opacity: 0 },
];
const STAGED = { transform: 'translateY(30px) scale(0.96)', opacity: 0 };
const INTERVAL = 3200;

function Ring({ value }: { value: number }) {
  const circumference = 2 * Math.PI * 16;
  return (
    <span className="relative grid size-11 place-items-center">
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="none" stroke="rgb(166 200 255 / 0.15)" strokeWidth="3" />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#46d69b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - value / 100)}
        />
      </svg>
      <span className="font-mono text-[0.8125rem] font-semibold text-fg">{value}</span>
    </span>
  );
}

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const [staged, setStaged] = useState(true);

  // Parallax: the pointer position (-1…1) goes into CSS variables; each layer
  // moves by its own amount and CSS transitions do the easing.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        stage.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        stage.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  // A new order every few seconds, paused while the tab is hidden.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let interval = 0;
    let stageTimer = 0;
    const advance = () => {
      setStaged(false);
      setTick((t) => t + 1);
      window.clearTimeout(stageTimer);
      stageTimer = window.setTimeout(() => setStaged(true), 800);
    };
    const start = () => {
      window.clearInterval(interval);
      interval = window.setInterval(advance, INTERVAL);
    };
    const onVisibility = () => (document.hidden ? window.clearInterval(interval) : start());
    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(stageTimer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const front = (tick + 2) % TOASTS.length;

  return (
    <div ref={stageRef} className="relative mx-auto aspect-[10/11] w-full max-w-[34rem]">
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-signal/25 blur-[90px]" />

      <div aria-hidden="true" className="parallax lens absolute left-[7%] right-[7%] top-[4%] aspect-square" style={{ '--depth': -16 } as React.CSSProperties}>
        <span className="lens__rim" />
      </div>

      <div className="parallax absolute inset-x-0 bottom-0 top-[2%] flex justify-center" style={{ '--depth': 10 } as React.CSSProperties}>
        <Image
          src="/images/kerim-cutout.webp"
          alt="Kerim Smajlović with his arms crossed"
          width={736}
          height={1033}
          loading="eager"
          sizes="(min-width: 1024px) 420px, 75vw"
          className="portrait-fade h-full w-auto object-contain object-bottom"
        />
      </div>

      <div
        aria-hidden="true"
        className="parallax glass absolute right-0 top-[5%] flex items-center gap-3 rounded-2xl py-2 pl-2 pr-4 sm:-right-[4%]"
        style={{ '--depth': -24 } as React.CSSProperties}
      >
        <Ring value={99} />
        <span className="text-xs leading-snug">
          <span className="block font-medium text-fg">Lighthouse performance</span>
          <span className="block font-mono text-[0.6875rem] text-faint">Steepfell · mobile</span>
        </span>
      </div>

      <div className="parallax absolute bottom-[8%] left-0 w-[min(20rem,84%)] sm:-left-[6%]" style={{ '--depth': 22 } as React.CSSProperties}>
        <p className="sr-only">Example orders from the Tender demo stores.</p>
        <ul aria-hidden="true" className="relative h-[6.5rem]">
          {TOASTS.map((toast, i) => {
            const slot = (front - i + TOASTS.length) % TOASTS.length;
            const isStaged = slot === 3 && staged;
            const look = isStaged ? STAGED : SLOTS[slot];
            return (
              <li
                key={toast.title}
                className="absolute inset-x-0 bottom-0 origin-top"
                style={{
                  ...look,
                  zIndex: TOASTS.length - slot,
                  transition: isStaged ? 'none' : 'transform 0.7s var(--ease-glide), opacity 0.5s ease',
                }}
              >
                <div className="glass rounded-2xl bg-[rgb(11_18_38/0.86)] p-3.5 pr-4">
                  {/* Cards behind the front one show only their glass shell. */}
                  <div className={`transition-opacity duration-300 ${slot === 0 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex items-center justify-between font-mono text-[0.6875rem] text-faint">
                      <span className="flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full bg-paid shadow-[0_0_8px_rgb(70_214_155/0.8)]" />
                        {toast.status}
                      </span>
                      <span>Tender · now</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-3">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-lg text-[0.6875rem] font-semibold text-white"
                        style={{ background: toast.tint }}
                      >
                        {toast.initials}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-fg">{toast.title}</span>
                        <span className="block truncate text-xs text-muted">{toast.meta}</span>
                      </span>
                      <span className="font-mono text-sm font-medium tabular-nums text-fg">{toast.amount}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
