import { site, yearsSince } from './site';

export type Principle = {
  label: string;
  title: string;
  body: string;
  figure: { value: string; caption: string } | { code: string[] };
  evidence: { label: string; href: string };
};

export const principles: Principle[] = [
  {
    label: 'Performance',
    title: 'Fast by default',
    body: 'I treat page weight as a budget. Prerendering, responsive AVIF and WebP, and code split by route keep pages quick on a phone on a slow connection.',
    figure: { value: '9.7 MB → 435 KB', caption: 'Steepfell home page, before and after the rebuild' },
    evidence: { label: 'Steepfell case study', href: '/work/steepfell' },
  },
  {
    label: 'Accessibility',
    title: 'Usable by everyone',
    body: 'Every control works from the keyboard, dialogs trap focus and close with Esc, touch targets are at least 44 px, and text meets WCAG AA contrast.',
    figure: { value: '100', caption: 'Lighthouse accessibility on every Steepfell page' },
    evidence: { label: 'Steepfell case study', href: '/work/steepfell' },
  },
  {
    label: 'Payments',
    title: 'Careful with money',
    body: 'Prices live in integer cents, webhooks are idempotent, and orders snapshot what was paid, so a retried payment can’t count stock twice.',
    figure: { code: ['amount: 8900, // €89.00', 'application_fee: 445, // 5%', "status: 'PENDING' → 'PAID'"] },
    evidence: { label: 'Tender case study', href: '/work/tender' },
  },
];

export function getProof(now = new Date()) {
  const years = yearsSince(site.shopifySince, now);
  return [
    { value: '120,000+', label: 'merchants on the Shopify apps I support' },
    { value: `${years}+ years`, label: 'in the Shopify ecosystem' },
    { value: 'Thousands', label: 'of 5-star merchant reviews' },
    { value: '99', label: 'Lighthouse performance on Steepfell' },
  ];
}
