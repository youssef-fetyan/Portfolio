import type { Metadata, MetadataRoute } from 'next';
import { SITE_LINKS, getRepoUrl } from '@/config/links';
import { LOCALES, SITE_META } from '@/config/site';
import { CURATED_ASSETS } from '@/content/assets.generated';
import { PROFILE } from '@/content/profile';
import { PROJECTS } from '@/data/projects';
import { oppositeLocale, pathFor } from '@/i18n/config';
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
  lang: Locale,
  mode: Mode,
  origin: string = getSiteOrigin(),
): Metadata {
  const dict = getDictionary(lang);
  const role = PROFILE.identity[mode][lang];
  const title = `${PROFILE.name[lang]} — ${role}`;
  const description = stripBackticks(
    mode === 'client' ? dict.hero.clientLead : dict.hero.recruiterLead,
  );
  const canonicalPath = pathFor(lang, mode);

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: pathFor('en', mode),
        ar: pathFor('ar', mode),
        'x-default': pathFor('en', mode),
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_META.ownerName[lang],
      type: 'website',
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: lang === 'ar' ? 'en_US' : 'ar_EG',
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
  lang: Locale,
  mode: Mode,
  origin: string = getSiteOrigin(),
): Metadata {
  const title = `${project.title[lang]} — ${PROFILE.name[lang]}`;
  const description = stripBackticks(project.framing[mode].summary[lang]);
  const canonicalPath = pathFor(lang, mode, project.slug);
  const coverImage = project.gallery.find((img) => img.role === 'cover') ?? project.gallery[0];
  const coverAsset = coverImage ? ASSET_MAP[coverImage.assetId] : undefined;

  const ogImages =
    coverAsset && coverImage
      ? [
          {
            url: coverAsset.src,
            width: coverAsset.width,
            height: coverAsset.height,
            alt: coverImage.caption[lang],
          },
        ]
      : undefined;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: pathFor('en', mode, project.slug),
        ar: pathFor('ar', mode, project.slug),
        'x-default': pathFor('en', mode, project.slug),
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_META.ownerName[lang],
      type: 'article',
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: lang === 'ar' ? 'en_US' : 'ar_EG',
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
  const entries: MetadataRoute.Sitemap = [];
  const modes: readonly Mode[] = ['recruiter', 'client'];

  for (const mode of modes) {
    for (const lang of LOCALES) {
      entries.push({
        url: `${origin}${pathFor(lang, mode)}`,
        changeFrequency: 'monthly',
        priority: mode === 'recruiter' ? 1.0 : 0.9,
        alternates: {
          languages: {
            en: `${origin}${pathFor('en', mode)}`,
            ar: `${origin}${pathFor('ar', mode)}`,
          },
        },
      });
    }
  }

  for (const project of projects) {
    for (const mode of modes) {
      for (const lang of LOCALES) {
        entries.push({
          url: `${origin}${pathFor(lang, mode, project.slug)}`,
          changeFrequency: 'monthly',
          priority: mode === 'recruiter' ? 0.8 : 0.7,
          alternates: {
            languages: {
              en: `${origin}${pathFor('en', mode, project.slug)}`,
              ar: `${origin}${pathFor('ar', mode, project.slug)}`,
            },
          },
        });
      }
    }
  }

  return entries;
}

export function buildPersonJsonLd(
  lang: Locale,
  mode: Mode,
  origin: string = getSiteOrigin(),
  projects: readonly Project[] = PROJECTS,
): Readonly<Record<string, unknown>> {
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
    name: PROFILE.name[lang],
    alternateName: PROFILE.name[oppositeLocale(lang)],
    jobTitle: PROFILE.identity[mode][lang],
    url: `${origin}${pathFor(lang, mode)}`,
    email: `mailto:${SITE_LINKS.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Giza',
      addressRegion: 'Greater Cairo',
      addressCountry: 'EG',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PROFILE.education.institution[lang],
    },
    sameAs,
    knowsAbout,
  };
}

export function buildChapterJsonLd(
  project: Project,
  lang: Locale,
  mode: Mode,
  origin: string = getSiteOrigin(),
): Readonly<Record<string, unknown>> {
  const repoUrl = getRepoUrl(project.slug);
  const url = `${origin}${pathFor(lang, mode, project.slug)}`;
  const headline = stripBackticks(project.framing[mode].question[lang]);
  const description = stripBackticks(project.framing[mode].summary[lang]);
  const keywords = project.stack.flatMap((g) => g.items);

  const author = {
    '@type': 'Person',
    name: PROFILE.name[lang],
    url: `${origin}${pathFor(lang, mode)}`,
  };

  if (repoUrl) {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title[lang],
      description,
      url,
      codeRepository: repoUrl,
      inLanguage: lang,
      author,
      keywords,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline,
    name: project.title[lang],
    description,
    url,
    inLanguage: lang,
    author,
    keywords,
  };
}
