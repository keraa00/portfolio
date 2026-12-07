export const site = {
  name: 'Kerim Smajlović',
  firstName: 'Kerim',
  role: 'Full-stack & Shopify developer',
  url: 'https://www.kerimsmajlovic.dev',
  email: 'smajlovickerim03@gmail.com',
  city: 'Sarajevo',
  country: 'Bosnia and Herzegovina',
  timeZone: 'Europe/Sarajevo',
  jobTitle: 'Shopify Developer',
  company: { name: 'Circeus', formerly: 'Shop Circle' },
  // First day in the Shopify ecosystem; the proof strip counts years from here.
  shopifySince: '2024-02-01',
  spokenLanguages: [
    { name: 'Bosnian', level: 'native' },
    { name: 'English', level: 'professional working proficiency' },
  ],
  github: { user: 'keraa00', url: 'https://github.com/keraa00' },
  linkedin: 'https://www.linkedin.com/in/kerim-smajlovi%C4%87-16a752269',
  title: 'Kerim Smajlović · Full-stack & Shopify developer',
  description:
    'Shopify developer at Circeus in Sarajevo, customising a suite of Shopify apps used by 120,000+ merchants. I build complete commerce products, from fast storefronts to a multi-tenant platform on Stripe Connect.',
} as const;

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Whole years since `iso`, floored. */
export function yearsSince(iso: string, now = new Date()) {
  const start = new Date(iso);
  let years = now.getFullYear() - start.getFullYear();
  if (now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())) {
    years -= 1;
  }
  return Math.max(years, 0);
}
