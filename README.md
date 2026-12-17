# Kerim Smajlović — Portfolio

Personal site of Kerim Smajlović, a full-stack and Shopify developer at Circeus (formerly Shop Circle) in Sarajevo.

**Live site:** [kerimsmajlovic.dev](https://www.kerimsmajlovic.dev)

---

## About

Liquid glass over a slowly drifting aurora. The hero is a poster: the first name set huge across the page, with a cut-out portrait standing in front of it. Projects appear as live screenshots in browser frames next to receipt-style fact sheets, and each one has its own case-study page.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, server components), React 19, TypeScript |
| Styling | Tailwind CSS v4 with design tokens in `@theme` |
| Type | Bricolage Grotesque (self-hosted, instanced and subset to 31 KB), Geist, Geist Mono |
| Motion | CSS keyframes and scroll-driven animations, Lenis smooth scrolling |
| Icons | React Icons (Simple Icons brands are drawn once in an SVG sprite) |
| Hosting | Vercel |

## Features

- A liquid-glass dock that sits at the top on desktop and the bottom on phones, with a pill that slides to the section on screen
- A poster hero with a live Sarajevo clock and a cut-out portrait in front of a giant wordmark, with mouse parallax
- Project cards with switchable screenshots, receipt-style facts and a copyable Stripe test card
- Case-study pages at `/work/[slug]`, statically generated, each with its own Open Graph image
- An experience timeline of glass cards, with personal projects linked alongside
- Open Graph image, favicons, `sitemap.xml`, `robots.txt` and JSON-LD, all generated in code
- Every animation is reduced or switched off when the visitor prefers reduced motion

## Editing content

All copy lives in typed files under `content/`, separate from the components:

| File | What it holds |
|---|---|
| `content/site.ts` | Name, role, email, socials, location, spoken languages, the two hero callouts |
| `content/projects.ts` | Featured projects, their case studies, and the "More builds" list |
| `content/experience.ts` | Roles and highlights |
| `content/stack.ts` | Logos and the grouped stack |
| `content/principles.ts` | The "How I build" cards |

Screenshots live in `public/work/`, and the cut-out portrait in `public/images/`. The fonts and portrait used for generated images are in `assets/`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Contact

- **Email** — smajlovickerim03@gmail.com
- **GitHub** — [github.com/keraa00](https://github.com/keraa00)
- **LinkedIn** — [Kerim Smajlović](https://www.linkedin.com/in/kerim-smajlovi%C4%87-16a752269)
