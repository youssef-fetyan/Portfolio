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

/**
 * English-only, hiring-focused portfolio routes: `/` and `/work/[slug]`.
 * Keeps the legacy signature for compatibility across shared chapter & explorer modules.
 */
export function pathFor(_lang: Locale, _mode: Mode, workSlug?: string): string {
  return workSlug ? `/work/${workSlug}` : '/';
}

export function modeFromPathname(pathname: string): Mode {
  void pathname;
  return 'recruiter';
}

export function workSlugFromPathname(pathname: string): string | undefined {
  const match = /^\/(?:(?:en|ar)\/)?(?:client\/)?work\/([^/]+)\/?$/.exec(pathname);
  return match?.[1];
}
