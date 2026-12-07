import { marquee } from '@/content/stack';
import { StackIcon } from '@/components/ui/StackSprite';

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee__group" aria-hidden={hidden || undefined}>
      {marquee.map(({ name, icon }) => (
        <li
          key={name}
          className="flex items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.035] py-2.5 pl-3 pr-4 text-sm text-muted shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]"
        >
          <StackIcon icon={icon} />
          {name}
        </li>
      ))}
    </ul>
  );
}

/** An endless row of logos: a quick read of the stack. The Stack section has the detail. */
export default function StackMarquee() {
  return (
    <div className="marquee mt-10 overflow-hidden py-2" role="region" aria-label="Technologies I work with">
      <div className="marquee__track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
