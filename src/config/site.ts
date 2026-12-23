export const SITE = {
  name: "Maverick's Car Care",
  title: "Maverick's Car Care | Auto Repair in Statesboro, GA",
  lang: 'en-US',
  description:
    'Auto repair and vehicle maintenance in Statesboro, GA. Clear explanations, honest recommendations, and customer approval before additional repairs.',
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
