import { site } from '@/content/site';
import Hero from '@/components/hero/Hero';
import ProofStrip from '@/components/sections/ProofStrip';
import StackMarquee from '@/components/sections/StackMarquee';
import Work from '@/components/sections/Work';
import Experience from '@/components/sections/Experience';
import HowIBuild from '@/components/sections/HowIBuild';
import Stack from '@/components/sections/Stack';
import StackSprite from '@/components/ui/StackSprite';
import Contact from '@/components/sections/Contact';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}/images/kerim-cutout.webp`,
  email: `mailto:${site.email}`,
  jobTitle: site.jobTitle,
  worksFor: { '@type': 'Organization', name: site.company.name },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'BA' },
  knowsLanguage: ['bs', 'en'],
  knowsAbout: ['Shopify', 'Liquid', 'E-commerce', 'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe Connect'],
  sameAs: [site.github.url, site.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />
      <main id="main">
        <StackSprite />
        <Hero />
        <ProofStrip />
        <StackMarquee />
        <Work />
        <Experience />
        <HowIBuild />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
