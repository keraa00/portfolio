'use client';

import { useSyncExternalStore } from 'react';
import { site } from '@/content/site';

const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: site.timeZone,
});

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 10_000);
  return () => window.clearInterval(id);
};

/** The current time in Sarajevo, ticking on the client. */
export default function LocalTime({ className = '' }: { className?: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => null,
  );

  return (
    <time className={`tabular-nums ${className}`} aria-label={time ? `${time} in ${site.city}` : undefined}>
      {time ?? '--:--'}
    </time>
  );
}
