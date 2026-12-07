'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/** The cut-out portrait in front of a glass lens, with a gentle pointer parallax. */
export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);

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

  return (
    <div ref={stageRef} className="relative mx-auto aspect-[10/11] w-[86%] max-w-[26rem]">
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
    </div>
  );
}
