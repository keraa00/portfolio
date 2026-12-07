import type { ReceiptRow } from '@/content/projects';

/** Label …………… value rows, like the lines on an order receipt. */
export default function Receipt({ rows, className = '' }: { rows: ReceiptRow[]; className?: string }) {
  return (
    <dl className={`border-y border-dashed border-line-strong py-1.5 ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="receipt-row">
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
