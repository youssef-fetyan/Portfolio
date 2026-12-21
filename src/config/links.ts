import type { SiteLinks } from '@/types/links';

export const SITE_LINKS: SiteLinks = {
  email: 'yousseffetyan47@gmail.com',
  phone: {
    display: '+20 101 179 9055',
    tel: '+201011799055',
    whatsapp: 'https://wa.me/201011799055',
  },
  linkedin: 'https://linkedin.com/in/youssef-fetyan',
  github: 'https://github.com/youssef-fetyan',
  freelance: {
    upwork: null,
    khamsat: null,
    nafezly: null,
  },
  cv: {
    en: null,
    ar: null,
  },
  repos: {
    'maritime-lambda': 'https://github.com/youssef-fetyan/maritime-vessel-traffic-platform',
    'clinic-queue': 'https://github.com/youssef-fetyan/clinic-pharmacy-queue',
    'customer-retention': 'https://github.com/youssef-fetyan/RetailBI-Customer-Retention',
    'olist-pipeline': 'https://github.com/youssef-fetyan/retail-data-pipeline',
    'bank-loan-risk': null,
    'oracle-concurrency-lab': null,
  },
  powerBiEmbeds: {
    'customer-retention': null,
    'bank-loan-risk': null,
    'olist-pipeline': null,
  },
};

export function getRepoUrl(slug: string): string | null {
  return SITE_LINKS.repos[slug] ?? null;
}

export function getPowerBiEmbedUrl(slug: string): string | null {
  return SITE_LINKS.powerBiEmbeds[slug] ?? null;
}

export function getMailtoUrl(subject?: string): string {
  if (!subject) {
    return `mailto:${SITE_LINKS.email}`;
  }
  return `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(subject)}`;
}
