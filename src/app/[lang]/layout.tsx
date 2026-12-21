import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Markazi_Text } from 'next/font/google';
import { LOCALES } from '@/config/site';
import { dirFor, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildHomeMetadata } from '@/lib/seo';
import { ThemeScript } from '@/context/theme-script';
import { AppProvider } from '@/context/app-provider';
import { SkipLink } from '@/components/layout/SkipLink';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CommandPaletteHost } from '@/components/command/CommandPaletteHost';
import '@/app/globals.css';

const markaziText = Markazi_Text({
  subsets: ['arabic', 'latin'],
  variable: '--font-markazi',
  display: 'swap',
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-sans-arabic',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const dynamicParams = false;

export function generateStaticParams(): Array<{ lang: string }> {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildHomeMetadata(lang, 'recruiter');
}

export interface LangLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly lang: string }>;
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dir = dirFor(lang);
  const dict = getDictionary(lang);
  const fontClasses = `${markaziText.variable} ${ibmPlexSansArabic.variable} ${ibmPlexMono.variable}`;

  return (
    <html
      lang={lang}
      dir={dir}
      data-theme="dark"
      className={fontClasses}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className={`${fontClasses} flex min-h-dvh flex-col bg-bg text-fg antialiased`}>
        <SkipLink dict={dict} />
        <AppProvider lang={lang}>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            {children}
            <SiteFooter dict={dict} />
          </div>
          <CommandPaletteHost />
        </AppProvider>
      </body>
    </html>
  );
}
