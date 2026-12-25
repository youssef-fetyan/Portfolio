import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, getProjectBySlug } from '@/data/projects';
import { buildChapterJsonLd, buildChapterMetadata } from '@/lib/seo';
import { CaseStudyChapter } from '@/components/work/CaseStudyChapter';
import { JsonLdScript } from '@/components/seo/JsonLdScript';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildChapterMetadata(project, 'en', 'recruiter');
}

export default async function CaseStudyPage({
  params,
}: {
  readonly params: Promise<{ readonly slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLdScript data={buildChapterJsonLd(project, 'en', 'recruiter')} />
      <CaseStudyChapter project={project} />
    </>
  );
}
