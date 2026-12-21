import type { Dir, Locale, Mode } from '@/types/app';
import { LOCALES } from '@/config/site';

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function dirFor(lang: Locale): Dir {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function oppositeLocale(lang: Locale): Locale {
  return lang === 'en' ? 'ar' : 'en';
}

export function pathFor(lang: Locale, mode: Mode, workSlug?: string): string {
  const base = mode === 'client' ? `/${lang}/client` : `/${lang}`;
  return workSlug ? `${base}/work/${workSlug}` : base;
}

export function modeFromPathname(pathname: string): Mode {
  return /^\/(?:en|ar)\/client(?:\/|$)/.test(pathname) ? 'client' : 'recruiter';
}

export function workSlugFromPathname(pathname: string): string | undefined {
  const match = /^\/(?:en|ar)(?:\/client)?\/work\/([^/]+)\/?$/.exec(pathname);
  return match?.[1];
}
