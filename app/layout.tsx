import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import './globals.css';
import { site } from '@/content/site';
import GlassDock from '@/components/nav/GlassDock';
import Footer from '@/components/sections/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import Spotlight from '@/components/ui/Spotlight';

// Bricolage Grotesque, pinned to the one setting the design uses (opsz 48, wdth 92)
// and subset to the characters the site needs: 31 KB instead of 182 KB.
const display = localFont({
  src: './fonts/BricolageGrotesque-Display.woff2',
  variable: '--font-bricolage',
  weight: '500 800',
  display: 'swap',
});

const sans = Geist({
  variable: '--font-geist',
  subsets: ['latin', 'latin-ext'],
});

const mono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'latin-ext'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    'Kerim Smajlović',
    'Shopify developer',
    'full-stack developer',
    'Sarajevo',
    'Next.js',
    'React',
    'e-commerce',
    'Stripe Connect',
    'Liquid',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#050814',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="aurora" aria-hidden="true">
          <div className="aurora__blob aurora__blob--1" />
          <div className="aurora__blob aurora__blob--2" />
          <div className="aurora__blob aurora__blob--3" />
          <div className="aurora__grain" />
        </div>
        <SmoothScroll />
        <Spotlight />
        <GlassDock />
        {children}
        <Footer />
      </body>
    </html>
  );
}
