import { icons, type IconKey } from '@/content/stack';

const symbolId = (key: IconKey) => `stack-${key}`;

/** Defines every stack logo once. Render it a single time per page, before anything uses <StackIcon>. */
export default function StackSprite() {
  return (
    <svg aria-hidden="true" className="absolute size-0 overflow-hidden">
      <defs>
        {(Object.keys(icons) as IconKey[]).map((key) => {
          const { Icon } = icons[key];
          return (
            <symbol key={key} id={symbolId(key)} viewBox="0 0 24 24">
              <Icon size={24} />
            </symbol>
          );
        })}
      </defs>
    </svg>
  );
}

/** A logo from the sprite, in its brand colour. */
export function StackIcon({ icon, className = 'size-4' }: { icon: IconKey; className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} style={{ color: icons[icon].color }}>
      <use href={`#${symbolId(icon)}`} />
    </svg>
  );
}
