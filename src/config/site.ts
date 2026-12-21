import type { Locale, Mode, Theme } from '@/types/app';

export const LOCALES: readonly Locale[] = ['en', 'ar'] as const;
export const DEFAULT_LOCALE: Locale = 'en';
export const DEFAULT_MODE: Mode = 'recruiter';
export const DEFAULT_THEME: Theme = 'dark';

export const STORAGE_KEYS = {
  theme: 'yf-theme',
  langCookie: 'yf-lang',
  modeCookie: 'yf-mode',
} as const;

export const SITE_META = {
  ownerName: {
    en: 'Youssef Fetyan Mohammed',
    ar: 'يوسف فتيان محمد',
  },
  shortName: {
    en: 'Youssef Fetyan',
    ar: 'يوسف فتيان',
  },
  location: {
    en: 'Greater Cairo / Giza, Egypt',
    ar: 'القاهرة الكبرى / الجيزة، مصر',
  },
  educationShort: {
    en: 'B.Sc. CS & AI · Helwan University (2028)',
    ar: 'بكالوريوس علوم الحاسب والذكاء الاصطناعي · جامعة حلوان (2028)',
  },
} as const;
