import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, STORAGE_KEYS } from '@/config/site';
import { isLocale } from '@/i18n/config';
import type { Locale } from '@/types/app';

function resolveLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(STORAGE_KEYS.langCookie)?.value;
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLang = request.headers.get('accept-language') ?? '';
  if (/(?:^|,)\s*ar\b/i.test(acceptLang)) {
    return 'ar';
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === '/' || pathname === '/client' || pathname === '/client/') {
    const locale = resolveLocale(request);
    const targetPath = pathname.startsWith('/client') ? `/${locale}/client` : `/${locale}`;
    const url = request.nextUrl.clone();
    url.pathname = targetPath;
    url.search = search;
    return NextResponse.redirect(url, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/client'],
};
