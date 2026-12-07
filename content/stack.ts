import type { IconType } from 'react-icons';
import {
  SiEslint,
  SiGit,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiShopify,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiZod,
} from 'react-icons/si';

/**
 * Every logo the site draws. StackSprite renders each one once as an SVG symbol;
 * the marquee and the stack grid reference them by key.
 * Colours are brand colours, lightened where the original is too dark on ink.
 */
export const icons = {
  shopify: { Icon: SiShopify, color: '#95BF47' },
  nextjs: { Icon: SiNextdotjs, color: '#FFFFFF' },
  react: { Icon: SiReact, color: '#61DAFB' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  tailwind: { Icon: SiTailwindcss, color: '#38BDF8' },
  vite: { Icon: SiVite, color: '#A78BFA' },
  nodejs: { Icon: SiNodedotjs, color: '#5FA04E' },
  postgresql: { Icon: SiPostgresql, color: '#6A9BD8' },
  prisma: { Icon: SiPrisma, color: '#E2E8F0' },
  supabase: { Icon: SiSupabase, color: '#3ECF8E' },
  mysql: { Icon: SiMysql, color: '#6FA8DC' },
  sqlite: { Icon: SiSqlite, color: '#74B9E8' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  graphql: { Icon: SiGraphql, color: '#E535AB' },
  stripe: { Icon: SiStripe, color: '#8B85FF' },
  zod: { Icon: SiZod, color: '#7B9EE8' },
  vercel: { Icon: SiVercel, color: '#FFFFFF' },
  netlify: { Icon: SiNetlify, color: '#32E6E2' },
  vitest: { Icon: SiVitest, color: '#FCC72B' },
  eslint: { Icon: SiEslint, color: '#8B7CF6' },
  git: { Icon: SiGit, color: '#F05032' },
  postman: { Icon: SiPostman, color: '#FF6C37' },
} satisfies Record<string, { Icon: IconType; color: string }>;

export type IconKey = keyof typeof icons;

export type Tech = { name: string; icon?: IconKey };

export const marquee: Required<Tech>[] = [
  { name: 'Shopify', icon: 'shopify' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'React', icon: 'react' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Prisma', icon: 'prisma' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Stripe', icon: 'stripe' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Vite', icon: 'vite' },
  { name: 'Vitest', icon: 'vitest' },
  { name: 'Vercel', icon: 'vercel' },
];

export type StackGroup = {
  title: string;
  icon?: IconKey;
  /** Shown instead of project links, for work that isn't a case study. */
  note?: string;
  /** Slugs from content/projects.ts. */
  usedIn?: string[];
  description?: string;
  items: Tech[];
  wide?: boolean;
};

export const stackGroups: StackGroup[] = [
  {
    title: 'Shopify',
    icon: 'shopify',
    note: 'Daily work at Circeus',
    description:
      'Custom Liquid, JavaScript and CSS that fits our Shopify apps into each merchant’s theme, storefront and checkout, plus end-to-end debugging when something breaks.',
    items: [
      { name: 'Liquid' },
      { name: 'Theme development' },
      { name: 'App support & customisation' },
      { name: 'Checkout & COD flows' },
      { name: 'Third-party app integrations' },
    ],
    wide: true,
  },
  {
    title: 'Frontend',
    usedIn: ['tender', 'steepfell', 'kerim-pillows'],
    items: [
      { name: 'React 19', icon: 'react' },
      { name: 'Next.js 16', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS v4', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Motion' },
      { name: 'Zustand' },
    ],
  },
  {
    title: 'Backend & data',
    usedIn: ['tender'],
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    title: 'APIs & payments',
    usedIn: ['tender'],
    items: [
      { name: 'REST' },
      { name: 'GraphQL', icon: 'graphql' },
      { name: 'Stripe Connect', icon: 'stripe' },
      { name: 'Payment Element', icon: 'stripe' },
      { name: 'Zod', icon: 'zod' },
    ],
  },
  {
    title: 'Ship & quality',
    usedIn: ['tender', 'steepfell', 'kerim-pillows'],
    items: [
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Netlify', icon: 'netlify' },
      { name: 'Vitest', icon: 'vitest' },
      { name: 'ESLint + jsx-a11y', icon: 'eslint' },
      { name: 'Git', icon: 'git' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
];
