'use client';

import { useEffect } from 'react';

/**
 * One pointer listener for the whole page: whichever [data-spotlight] element
 * is under the cursor gets --mx / --my, which the .spotlight glow follows.
 */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const el = (last.target as Element | null)?.closest?.<HTMLElement>('[data-spotlight]');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${last.clientX - rect.left}px`);
      el.style.setProperty('--my', `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
