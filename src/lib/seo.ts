import type { Metadata, MetadataRoute } from 'next';
import { SITE_LINKS, getRepoUrl } from '@/config/links';
import { SITE_META } from '@/config/site';
import { CURATED_ASSETS } from '@/content/assets.generated';
import { PROFILE } from '@/content/profile';
import { PROJECTS } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { stripBackticks } from '@/lib/project-helpers';
import type { Locale, Mode } from '@/types/app';
import type { CuratedAsset, Project } from '@/types/content';

const DEFAULT_SITE_ORIGIN = 'https://youssef-fetyan.vercel.app';
const ASSET_MAP: Readonly<Record<string, CuratedAsset>> = CURATED_ASSETS;

export function getSiteOrigin(
  env: Readonly<Record<string, string | undefined>> = process.env,
): string {
  const configured = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const vercelProd = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const withScheme = /^https?:\/\//i.test(vercelProd) ? vercelProd : `https://${vercelProd}`;
    return withScheme.replace(/\/+$/, '');
  }
  const vercelPreview = env.VERCEL_URL?.trim();
  if (vercelPreview) {
    const withScheme = /^https?:\/\//i.test(vercelPreview)
      ? vercelPreview
      : `https://${vercelPreview}`;
    return withScheme.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_ORIGIN;
}

export function buildHomeMetadata(
  lang: Locale = 'en',
  mode: Mode = 'recruiter',
  origin: string = getSiteOrigin(),
): Metadata {
  void lang;
  void mode;
  const dict = getDictionary('en');
  const role = PROFILE.identity.recruiter.en;
  const title = `${PROFILE.name.en} — ${role}`;
  const description = stripBackticks(dict.hero.recruiterLead);
  const canonicalPath = pathFor('en', 'recruiter');

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_META.ownerName.en,
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildChapterMetadata(
  project: Project,
  lang: Locale = 'en',
  mode: Mode = 'recruiter',
  origin: string = getSiteOrigin(),
): Metadata {
  void lang;
  void mode;
  const title = `${project.title.en} — ${PROFILE.name.en}`;
  const description = stripBackticks(project.framing.recruiter.summary.en);
  const canonicalPath = pathFor('en', 'recruiter', project.slug);
  const coverImage = project.gallery.find((img) => img.role === 'cover') ?? project.gallery[0];
  const coverAsset = coverImage ? ASSET_MAP[coverImage.assetId] : undefined;

  const ogImages =
    coverAsset && coverImage
      ? [
          {
            url: coverAsset.src,
            width: coverAsset.width,
            height: coverAsset.height,
            alt: coverImage.caption.en,
          },
        ]
      : undefined;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_META.ownerName.en,
      type: 'article',
      locale: 'en_US',
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(coverAsset ? { images: [coverAsset.src] } : {}),
    },
  };
}

export function buildSitemapEntries(
  projects: readonly Project[] = PROJECTS,
  origin: string = getSiteOrigin(),
): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${origin}/`,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
  ];

  for (const project of projects) {
    entries.push({
      url: `${origin}${pathFor('en', 'recruiter', project.slug)}`,
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  return entries;
}

export function buildPersonJsonLd(
  lang: Locale = 'en',
  mode: Mode = 'recruiter',
  origin: string = getSiteOrigin(),
  projects: readonly Project[] = PROJECTS,
): Readonly<Record<string, unknown>> {
  void lang;
  void mode;
  const sameAs = [
    SITE_LINKS.github,
    SITE_LINKS.linkedin,
    SITE_LINKS.freelance.upwork,
    SITE_LINKS.freelance.khamsat,
    SITE_LINKS.freelance.nafezly,
  ].filter((url): url is string => url !== null);

  const knowsAbout = Array.from(
    new Set([
      ...PROFILE.certifications.flatMap((c) => c.topics),
      ...projects.flatMap((p) => p.stack.flatMap((g) => g.items)),
    ]),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name.en,
    jobTitle: PROFILE.identity.recruiter.en,
    url: `${origin}/`,
    email: `mailto:${SITE_LINKS.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Giza',
      addressRegion: 'Greater Cairo',
      addressCountry: 'EG',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PROFILE.education.institution.en,
    },
    sameAs,
    knowsAbout,
  };
}

export function buildChapterJsonLd(
  project: Project,
  lang: Locale = 'en',
  mode: Mode = 'recruiter',
  origin: string = getSiteOrigin(),
): Readonly<Record<string, unknown>> {
  void lang;
  void mode;
  const repoUrl = getRepoUrl(project.slug);
  const url = `${origin}${pathFor('en', 'recruiter', project.slug)}`;
  const headline = stripBackticks(project.framing.recruiter.question.en);
  const description = stripBackticks(project.framing.recruiter.summary.en);
  const keywords = project.stack.flatMap((g) => g.items);

  const author = {
    '@type': 'Person',
    name: PROFILE.name.en,
    url: `${origin}/`,
  };

  if (repoUrl) {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title.en,
      description,
      url,
      codeRepository: repoUrl,
      inLanguage: 'en',
      author,
      keywords,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline,
    name: project.title.en,
    description,
    url,
    inLanguage: 'en',
    author,
    keywords,
  };
}
