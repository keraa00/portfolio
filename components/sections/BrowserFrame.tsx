'use client';

import { useState } from 'react';
import Image from 'next/image';
import { LuLock } from 'react-icons/lu';
import type { Screen } from '@/content/projects';

type Props = {
  host: string;
  screens: [Screen, Screen];
  sizes: string;
};

/** A browser window around two real screenshots, switchable from the address bar. */
export default function BrowserFrame({ host, screens, sizes }: Props) {
  const [index, setIndex] = useState(0);
  const current = screens[index];

  return (
    <figure className="frame group/frame">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
        <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-black/25 px-3 py-1 font-mono text-[0.6875rem] text-muted">
          <LuLock aria-hidden="true" className="size-3 shrink-0 text-faint" />
          <span className="truncate">
            {host}
            <span className="text-faint">{current.path === '/' ? '' : current.path}</span>
          </span>
        </span>
        <span role="group" aria-label="Screen" className="flex shrink-0 rounded-full bg-black/25 p-0.5">
          {screens.map((screen, i) => (
            <button
              key={screen.label}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className="rounded-full px-2.5 py-1 font-mono text-[0.6875rem] text-faint transition-colors hover:text-fg aria-pressed:bg-white/10 aria-pressed:text-fg"
            >
              {screen.label}
            </button>
          ))}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
        {screens.map((screen, i) => (
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            fill
            sizes={sizes}
            aria-hidden={index !== i}
            className={`object-cover object-top transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/frame:scale-[1.015] ${
              index === i ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <figcaption className="sr-only">
        {current.alt}, on {host}
      </figcaption>
    </figure>
  );
}
