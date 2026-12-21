import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { buildHomeMetadata, buildPersonJsonLd } from '@/lib/seo';
import { PortfolioPage } from '@/components/home/PortfolioPage';
import { Credentials } from '@/components/home/Credentials';
import { JsonLdScript } from '@/components/seo/JsonLdScript';

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildHomeMetadata(lang, 'recruiter');
}

export default async function RecruiterHomePage({
  params,
}: {
  readonly params: Promise<{ readonly lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  return (
    <>
      <JsonLdScript data={buildPersonJsonLd(lang, 'recruiter')} />
      <PortfolioPage credentialsSlot={<Credentials lang={lang} dict={dict} />} />
    </>
  );
}
