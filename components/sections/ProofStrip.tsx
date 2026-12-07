import { getProof } from '@/content/principles';

export default function ProofStrip() {
  const proof = getProof();
  return (
    <div className="container-x">
      <dl className="fade-up grid grid-cols-2 border-y border-line lg:grid-cols-4" style={{ '--d': '650ms' } as React.CSSProperties}>
        {proof.map((item, i) => (
          <div
            key={item.label}
            className={`flex flex-col gap-1.5 py-6 pr-4 lg:py-7 lg:pl-7 lg:first:pl-0 ${
              i % 2 === 1 ? 'border-l border-line pl-4' : ''
            } ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dt className="text-sm leading-snug text-muted">{item.label}</dt>
            <dd className="display order-first text-[clamp(1.6rem,1.1rem+1.4vw,2.25rem)] font-semibold leading-none text-fg">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
