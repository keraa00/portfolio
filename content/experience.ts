export type Role = {
  role: string;
  company: string;
  companyNote?: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: { lead: string; text: string }[];
  tags: string[];
};

export const experience: Role[] = [
  {
    role: 'Shopify Developer / Support Developer',
    company: 'Circeus',
    companyNote: 'formerly Shop Circle',
    start: 'Feb 2024',
    end: 'Present',
    location: 'Sarajevo',
    summary:
      'I make a suite of Shopify apps work for real stores: custom code for individual merchants, end-to-end debugging, and support across time zones.',
    highlights: [
      { lead: '120,000+ merchants', text: 'Technical support and custom code across a suite of Shopify apps, for stores worldwide.' },
      { lead: 'Thousands of 5-star reviews', text: 'Merchants across multiple time zones, supported in English.' },
      { lead: 'Code for every store', text: 'Custom Liquid, JavaScript and CSS that adapts app behaviour to each theme, storefront and checkout.' },
      { lead: 'One-offs into patterns', text: 'Bespoke requests that fall outside standard configuration, turned into reusable solutions.' },
    ],
    tags: ['Liquid', 'JavaScript', 'CSS', 'Shopify apps', 'Checkout & COD flows'],
  },
  {
    role: 'Salesforce Administrator Intern',
    company: 'ECHO Technology Solutions',
    start: 'Oct 2023',
    end: 'Dec 2023',
    location: 'Sarajevo',
    summary:
      'Day-to-day Salesforce administration, including user, data and configuration tasks, inside the local engineering team of a US-headquartered consultancy.',
    highlights: [],
    tags: ['Salesforce', 'CRM'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'ZIRA',
    start: 'May 2023',
    end: 'Jun 2023',
    location: 'Sarajevo',
    summary: 'Built a 3D game in a team using Java and Spring Boot, applying object-oriented design throughout.',
    highlights: [],
    tags: ['Java', 'Spring Boot', 'OOP'],
  },
];
