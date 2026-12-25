import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Mono, Schibsted_Grotesk } from 'next/font/google';
import { en } from '@/i18n/dictionaries/en';
import { buildHomeMetadata } from '@/lib/seo';
import { AppProvider } from '@/context/app-provider';
import { SkipLink } from '@/components/layout/SkipLink';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CommandPaletteHost } from '@/components/command/CommandPaletteHost';
import '@/app/globals.css';

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-schibsted',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export function generateMetadata(): Metadata {
  return buildHomeMetadata('en', 'recruiter');
}

export interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const fontClasses = `${schibstedGrotesk.variable} ${ibmPlexMono.variable}`;

  return (
    <html lang="en" dir="ltr" data-theme="dark" className={fontClasses}>
      <body className={`${fontClasses} flex min-h-dvh flex-col bg-bg text-fg antialiased`}>
        <SkipLink dict={en} />
        <AppProvider>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            {children}
            <SiteFooter dict={en} />
          </div>
          <CommandPaletteHost />
        </AppProvider>
      </body>
    </html>
  );
}
