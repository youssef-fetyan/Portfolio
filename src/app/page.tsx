import type { Metadata } from 'next';
import { en } from '@/i18n/dictionaries/en';
import { buildHomeMetadata, buildPersonJsonLd } from '@/lib/seo';
import { PortfolioPage } from '@/components/home/PortfolioPage';
import { Credentials } from '@/components/home/Credentials';
import { JsonLdScript } from '@/components/seo/JsonLdScript';

export function generateMetadata(): Metadata {
  return buildHomeMetadata('en', 'recruiter');
}

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={buildPersonJsonLd('en', 'recruiter')} />
      <PortfolioPage credentialsSlot={<Credentials lang="en" dict={en} />} />
    </>
  );
}
