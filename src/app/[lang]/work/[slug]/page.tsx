import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES } from '@/config/site';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { isLocale } from '@/i18n/config';
import { buildChapterJsonLd, buildChapterMetadata } from '@/lib/seo';
import { CaseStudyChapter } from '@/components/work/CaseStudyChapter';
import { JsonLdScript } from '@/components/seo/JsonLdScript';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ lang: string; slug: string }> {
  return LOCALES.flatMap((lang) => PROJECTS.map((project) => ({ lang, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly lang: string; readonly slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildChapterMetadata(project, lang, 'recruiter');
}

export default async function RecruiterCaseStudyPage({
  params,
}: {
  readonly params: Promise<{ readonly lang: string; readonly slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLdScript data={buildChapterJsonLd(project, lang, 'recruiter')} />
      <CaseStudyChapter project={project} />
    </>
  );
}
