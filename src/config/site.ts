export const SITE = {
  name: 'Maverick',
  title: 'Maverick',
  description:
    'Maverick',
  url:
    (typeof process !== 'undefined' && process.env.SITE_URL) ||
    'https://example.com',
  twitterHandle: '',
  socials: {
    twitter: '',
    github: '',
    linkedin: '',
  },
} as const;

export type SiteConfig = typeof SITE;
