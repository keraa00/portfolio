'use client';

import { useRef } from 'react';

/** Pulls its child a little towards the cursor. Inert on touch and with reduced motion. */
export default function Magnetic({ children, strength = 0.22 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (event: React.PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.translate = `${x}px ${y}px`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.translate = '0px 0px';
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-flex transition-[translate] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
    >
      {children}
    </span>
  );
}
