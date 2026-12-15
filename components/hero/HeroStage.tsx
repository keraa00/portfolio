'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/**
 * The poster: a giant wordmark with the cut-out portrait standing in front of it.
 * The pointer nudges the two layers in opposite directions for a little depth.
 */
export default function HeroStage({ wordmark }: { wordmark: string }) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Parallax: the pointer position (-1…1) goes into CSS variables; each layer
  // moves by its own --depth and CSS transitions do the easing.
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

  return (
    <div ref={stageRef} className="poster relative w-full">
      <div aria-hidden="true" className="parallax absolute inset-x-0 top-0 flex justify-center" style={{ '--depth': -10 } as React.CSSProperties}>
        <span className="wordmark poster-in">{wordmark}</span>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-[4%] left-1/2 h-[34%] w-[min(46rem,110%)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(33_150_243/0.34),transparent)]"
      />

      <div className="poster__portrait parallax relative z-10 mx-auto w-[min(19rem,60vw)]" style={{ '--depth': 8 } as React.CSSProperties}>
        <Image
          src="/images/kerim-cutout.webp"
          alt="Kerim Smajlović with his arms crossed"
          width={736}
          height={1033}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 640px) 304px, 60vw"
          className="rise-in portrait-fade h-auto w-full"
        />
      </div>
    </div>
  );
}
