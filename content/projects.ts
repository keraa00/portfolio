export type ReceiptRow = { label: string; value: string };

export type Screen = { src: string; alt: string; label: string; path: string };

export type CaseSection =
  | { kind: 'groups'; title: string; groups: { title: string; items: string[] }[] }
  | { kind: 'list'; title: string; intro?: string; items: string[] }
  | { kind: 'table'; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  tagline: string;
  lede: string;
  host: string;
  screens: [Screen, Screen];
  receipt: ReceiptRow[];
  underTheHood?: string[];
  testCard?: string;
  tags: string[];
  links: { live: string; source: string; extra?: { label: string; href: string } };
  caseStudy: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: 'tender',
    title: 'Tender',
    kind: 'Multi-tenant commerce demo',
    year: '2026',
    tagline: 'Many stores, one codebase, every cent accounted for.',
    lede: 'A portfolio demo of a multi-tenant store builder. Sign up, open a store, list products and check out with a Stripe test card. Every store is an isolated tenant with its own catalogue, orders and Stripe account, and a 5% platform fee is split off at the moment of the charge.',
    host: 'tender-ecommerce.vercel.app',
    screens: [
      { src: '/work/tender.webp', alt: 'Tender landing page with the sale simulator splitting a $100 order', label: 'Landing', path: '/' },
      { src: '/work/tender-store.webp', alt: 'The Nordhavn Supply demo storefront on Tender', label: 'Storefront', path: '/s/nordhavn-supply' },
    ],
    receipt: [
      { label: 'Payments', value: 'Stripe Connect in test mode, direct charges, 5% fee' },
      { label: 'Languages', value: '12, incl. right-to-left Arabic' },
      { label: 'Checkout', value: 'Address forms for 30+ countries' },
      { label: 'Seller admin', value: 'Orders, discounts, shipping, theme editor' },
      { label: 'Tests', value: 'Vitest across pricing, discounts and refunds' },
    ],
    underTheHood: [
      'The tenant comes from the URL and the session, never the request body.',
      'Webhooks settle orders with a conditional UPDATE, so a retry never counts stock twice.',
      'Money is integer cents everywhere, and orders snapshot their prices and commission.',
    ],
    testCard: '4242 4242 4242 4242',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma 7', 'Supabase', 'Stripe Connect', 'Zod', 'Vitest'],
    links: {
      live: 'https://tender-ecommerce.vercel.app',
      source: 'https://github.com/keraa00/Tender-ecommerce',
      extra: { label: 'Security audit', href: 'https://github.com/keraa00/Tender-ecommerce/blob/main/SECURITY_AUDIT.md' },
    },
    caseStudy: [
      {
        kind: 'groups',
        title: 'What it does',
        groups: [
          {
            title: 'For shoppers',
            items: [
              'Branded storefronts at /s/<store> with collections, search and product pages, priced in the store’s own currency.',
              'A one-page checkout with an embedded Stripe Payment Element, 3-D Secure included.',
              'Address forms that adapt to 30+ countries, and an optional saved checkout.',
              'Discount codes and automatic discounts priced live. “Buy it now” without losing the cart.',
            ],
          },
          {
            title: 'For sellers',
            items: [
              'An admin for orders, products with variants and photos, collections, customers and analytics.',
              'Live alerts for new paid orders.',
              'Discounts: percentage, fixed amount, buy X get Y and free shipping, with segments, limits and schedules.',
              'Shipping zones and rates by country, region, order value or weight.',
              'A theme editor with sections, fonts, accent colours, live preview and draft/publish.',
            ],
          },
          {
            title: 'Platform and accounts',
            items: [
              'Stripe-hosted onboarding. Refunds and disputes happen in the seller’s own Stripe Dashboard and sync back.',
              'Store moderation: feature stores on the landing page, or suspend them.',
              'Account settings with email and password change, active sessions, data export and account deletion.',
              'Storefront and admin in 12 languages, including right-to-left Arabic.',
            ],
          },
        ],
      },
      {
        kind: 'list',
        title: 'How it works',
        intro: 'The decisions that keep tenants apart and money correct.',
        items: [
          'Seller-admin requests resolve their store through getStoreContext(slug, session), which also proves membership. Non-members get a 404, not a 403.',
          'Every query is scoped by storeId. Uniqueness constraints are composite with it, and only a few named callers may use the unscoped client.',
          'Charges are direct charges on the seller’s Stripe account, with the commission taken as an application_fee_amount on the post-discount total.',
          'Webhooks and settlement are idempotent. A conditional UPDATE … WHERE status = ‘PENDING’ means a retried webhook and the confirmation page can race safely.',
          'Money is stored as integer cents, and orders snapshot their lines, prices, addresses and commission.',
          'The Supabase Data API is closed. Grants are revoked and RLS is a deny-all backstop, so every read and write goes through Prisma on the server.',
        ],
      },
      {
        kind: 'list',
        title: 'Known gaps',
        intro: 'Tender is a portfolio demo that runs in Stripe test mode, not a commercial service. Gaps I’ve left open:',
        items: [
          'Order confirmation emails (auth emails already work).',
          'Automated tenant-isolation tests.',
          'Order history for shoppers.',
          'Rate limiting or CAPTCHA at the application level.',
        ],
      },
    ],
  },
  {
    slug: 'steepfell',
    title: 'Steepfell',
    kind: 'Storefront and Brew Lab',
    year: '2025–26',
    tagline: 'Grit-free coffee gear for the trail, the café and home.',
    lede: 'A coffee-gear store with a ratio calculator, a guided brew timer, a brewer quiz and ⌘K search across the whole site. Every public page is prerendered, so it appears before any JavaScript loads.',
    host: 'steepfell-e-commerce.vercel.app',
    screens: [
      { src: '/work/steepfell.webp', alt: 'Steepfell home page: Brew anywhere. Be anywhere.', label: 'Home', path: '/' },
      { src: '/work/steepfell-lab.webp', alt: 'The Steepfell Brew Lab with its ratio calculator', label: 'Brew Lab', path: '/brew-lab' },
    ],
    receipt: [
      { label: 'Lighthouse', value: '97–99 performance, 100 accessibility' },
      { label: 'Home page', value: '9.7 MB → 435 KB' },
      { label: 'Rendering', value: 'Every public page prerendered' },
    ],
    tags: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'React Router 7', 'Zustand', 'Motion', 'Lenis'],
    links: {
      live: 'https://steepfell-e-commerce.vercel.app',
      source: 'https://github.com/keraa00/steepfell-e-commerce',
    },
    caseStudy: [
      {
        kind: 'groups',
        title: 'What it does',
        groups: [
          {
            title: 'Storefront',
            items: [
              'Category, price, finish and stock filters, sorting and search, all kept in the URL so results can be shared.',
              'Product pages with a swipeable gallery, hover zoom, finish swatches and a sticky add-to-cart bar on mobile.',
              'A slide-in cart with undo, a free-shipping progress bar and a suggested add-on.',
              'A validated demo checkout that ends in an order confirmation, plus a wishlist.',
            ],
          },
          {
            title: 'Brew Lab',
            items: [
              'A ratio calculator for French press, pour over and cold brew, in metric or imperial.',
              'A guided brew timer with a progress ring, step-by-step instructions and an optional chime.',
              'A five-question “Find your brewer” quiz whose result follows you around the site.',
            ],
          },
          {
            title: 'Experience',
            items: [
              'Page transitions, scroll reveals, a fly-to-cart animation and smooth scrolling, all reduced for visitors who prefer less motion.',
              'Every control works from the keyboard, dialogs trap focus and close with Esc, and touch targets are at least 44 px.',
              'Site-wide fuzzy search (⌘K) across products, guides and pages.',
            ],
          },
        ],
      },
      {
        kind: 'table',
        title: 'Performance',
        intro: 'Lighthouse, mobile, simulated slow 4G, on a production build served over HTTP/2.',
        columns: ['Page', 'Performance', 'Accessibility', 'Best practices', 'SEO', 'LCP'],
        rows: [
          ['Home', '99', '100', '100', '100', '1.7 s'],
          ['Shop', '98', '100', '100', '100', '2.3 s'],
          ['Product', '98', '100', '100', '100', '2.3 s'],
          ['Brew Lab', '98', '100', '100', '100', '2.1 s'],
          ['Guides', '98', '100', '100', '100', '2.3 s'],
          ['Our story', '97', '100', '100', '100', '2.4 s'],
        ],
        note: 'Compared with the original single-page site, the home page went from a performance score of 84 to 99, and its download size fell from 9.7 MB to about 435 KB.',
      },
      {
        kind: 'list',
        title: 'How it works',
        items: [
          'Every public page is rendered to static HTML at build time. React then takes over in place, and a small guard keeps on-screen content from flickering during the handover.',
          'State lives in small Zustand stores. Cart, wishlist, quiz result and calculator settings persist to localStorage; panels stay in memory.',
          'Images are imported with a ?responsive query that produces AVIF, WebP and JPG at several widths, lazy-loaded unless marked priority.',
          'Colours, type scale, radii, easing and shadows are Tailwind v4 theme tokens, with the default palette removed.',
        ],
      },
      {
        kind: 'list',
        title: 'What’s next',
        items: [
          'Original product and lifestyle photography, with a photo for every finish.',
          'A real backend for payments, inventory and the newsletter.',
          'Canonical links, absolute social preview URLs and a sitemap.',
          'An end-to-end test suite in Playwright.',
        ],
      },
    ],
  },
  {
    slug: 'kerim-pillows',
    title: 'Kerim Pillows',
    kind: 'Storefront',
    year: '2025–26',
    tagline: 'Sleep like you’re still checked in.',
    lede: 'A store for hotel-style pillows with a three-question pillow concierge. Its answers become a shareable link, and the bag keeps multi-buy savings worked out in integer cents.',
    host: 'kerim-pillows-e-commerce.netlify.app',
    screens: [
      { src: '/work/pillows.webp', alt: 'Kerim Pillows home page with the pillow concierge', label: 'Concierge', path: '/' },
      { src: '/work/pillows-shop.webp', alt: 'The pillow menu comparing firmness, loft and fill', label: 'Pillow menu', path: '/shop' },
    ],
    receipt: [
      { label: 'Multi-buy', value: '2+ saves 5%, 4+ saves 10%, in cents' },
      { label: 'Finder', value: 'Shareable results, e.g. ?p=side&t=warm' },
      { label: 'Tests', value: 'Vitest: pricing, finder, search, bag' },
    ],
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'React Router', 'Zustand', 'Motion', 'Vitest'],
    links: {
      live: 'https://kerim-pillows-e-commerce.netlify.app/',
      source: 'https://github.com/keraa00/pillows',
    },
    caseStudy: [
      {
        kind: 'list',
        title: 'What it does',
        items: [
          'Six pillows laid out like a hotel pillow menu, compared by firmness, loft, fill and who they suit.',
          'A pillow concierge: three questions about how you sleep, mapped to one pillow. Results are shareable, e.g. /finder?p=side&t=warm&f=down.',
          'A bag that persists in localStorage, with multi-buy pricing: 2+ of the same pillow saves 5%, 4+ saves 10%, sizes counted together.',
        ],
      },
      {
        kind: 'list',
        title: 'How it’s put together',
        items: [
          'Design tokens live in one @theme block. Components use the generated utilities, never raw colours.',
          'Pricing, finder, search and menu sorting are pure functions in src/lib, each covered by Vitest.',
          'ESLint runs with jsx-a11y, and Prettier keeps formatting consistent.',
        ],
      },
      {
        kind: 'list',
        title: 'Performance',
        items: [
          'Images are processed at build time by vite-imagetools, and only the page’s largest photo loads eagerly.',
          'Pages other than home and shop are split into their own chunks. A small route map lets a deep link download its page code in parallel with the main bundle.',
          'Motion’s layout features (about 37 KB gzipped) load after the first paint.',
          'Fonts are self-hosted, the two above the fold are preloaded, and fallbacks are metric-matched so the swap doesn’t move text.',
        ],
      },
    ],
  },
];

export type Build = {
  title: string;
  kind: string;
  year: string;
  summary: string;
  detail: string;
  tags: string[];
  links: { label: string; href: string }[];
};

export const moreBuilds: Build[] = [
  {
    title: 'Releasit COD Detector',
    kind: 'Internal support tool',
    year: '2025',
    summary: 'A helper for my Releasit support work at Circeus',
    detail:
      'A Manifest V3 Chrome extension I made to speed up support on Releasit, one of Circeus’s Shopify apps. Open it on a merchant’s store and it shows the Shopify domain, the page type, whether the Releasit COD Form is active and which version runs, the sold-out state, and whether GemPages or PageFly built the page.',
    tags: ['JavaScript', 'Chrome MV3', 'Shopify'],
    links: [{ label: 'Source', href: 'https://github.com/keraa00/releasit-browser-extension' }],
  },
  {
    title: 'Slido',
    kind: 'Web app',
    year: '2023',
    summary: 'Live Q&A between an audience and a lecturer',
    detail: 'A web app for communication between an audience and a lecturer, built with Node.js, Express, PostgreSQL and EJS.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'EJS'],
    links: [
      { label: 'Source', href: 'https://github.com/keraa00/Slido' },
      { label: 'Demo video', href: 'https://youtu.be/QMPhSW_C9VU' },
    ],
  },
  {
    title: 'Sportsman',
    kind: 'Team project',
    year: '2023',
    summary: 'Build a team and book games in your city’s sports halls',
    detail:
      'Players create teams, invite friends and schedule games in the sports halls available in their city. Hall owners can register and list their own halls. Built in a team with React and Django.',
    tags: ['React', 'Django'],
    links: [
      { label: 'Source', href: 'https://github.com/keraa00/Sportsman_app_FE' },
      { label: 'Demo video', href: 'https://youtu.be/-zNWiPJRlKA' },
    ],
  },
  {
    title: 'Brick Breaker',
    kind: 'Java game',
    year: '2023',
    summary: 'The arcade classic, playable in a GUI or the console',
    detail: 'A Brick Breaker game written in Java that runs both as a desktop GUI and in the terminal.',
    tags: ['Java'],
    links: [{ label: 'Source', href: 'https://github.com/keraa00/Brick-Breaker' }],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
