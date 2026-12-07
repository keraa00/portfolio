'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

/**
 * Lenis smooth scrolling, including in-page anchor links. Off for reduced motion.
 * Loaded after hydration so it stays out of the first paint's critical path.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lenis: Lenis | undefined;
    let cancelled = false;
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
    };
  }, []);

  return null;
}
