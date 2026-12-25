import { SITE_LINKS } from '@/config/links';
import { PROFILE } from '@/content/profile';
import { PROJECTS, getMetricById, getRenderableMetrics } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { matchesSearchQuery, normalizeForSearch } from '@/lib/arabic-normalize';
import { getActiveFreelanceLinks, stripBackticks } from '@/lib/project-helpers';
import type { Locale, Mode, Theme } from '@/types/app';
import type { Project } from '@/types/content';
import type { SiteLinks } from '@/types/links';

export type CommandGroup = 'projects' | 'actions' | 'links';

export type CommandIconName =
  | 'chapter'
  | 'mode'
  | 'lang'
  | 'theme'
  | 'copy'
  | 'github'
  | 'linkedin'
  | 'cv'
  | 'external';

export type CommandAction =
  | { readonly kind: 'navigate'; readonly href: string }
  | { readonly kind: 'set-mode'; readonly mode: Mode }
  | { readonly kind: 'switch-lang'; readonly lang: Locale }
  | { readonly kind: 'toggle-theme' }
  | { readonly kind: 'copy-email'; readonly email: string }
  | { readonly kind: 'open-external'; readonly href: string };

export interface CommandEntry {
  readonly id: string;
  readonly group: CommandGroup;
  readonly label: string;
  readonly subtitle?: string;
  readonly badge?: string;
  readonly icon: CommandIconName;
  readonly searchText: string;
  readonly action: CommandAction;
}

export interface BuildCommandItemsOptions {
  readonly lang: Locale;
  readonly mode: Mode;
  readonly theme: Theme;
  readonly dict: Dictionary;
  readonly projects?: readonly Project[];
  readonly links?: SiteLinks;
}

function orderProjectsForMode(projects: readonly Project[], mode: Mode): readonly Project[] {
  const featured = projects
    .filter((p) => p.tier === 'featured')
    .sort((a, b) => a.rank[mode] - b.rank[mode]);
  const spotlight = projects
    .filter((p) => p.tier === 'spotlight')
    .sort((a, b) => a.rank[mode] - b.rank[mode]);
  return [...featured, ...spotlight];
}

function buildProjectSearchText(project: Project): string {
  const renderableMetrics = getRenderableMetrics(project);
  const parts: string[] = [
    project.slug,
    project.title.en,
    project.title.ar,
    project.archetype.en,
    project.archetype.ar,
    project.framing.recruiter.question.en,
    project.framing.recruiter.headline.en,
    project.framing.recruiter.summary.en,
    ...project.stack.flatMap((group) => [group.label.en, ...group.items]),
    ...renderableMetrics.flatMap((m) => [m.display, m.label.en]),
    ...(project.assistantHints?.triggers.en ?? []),
    ...(project.assistantHints?.triggers.ar ?? []),
  ];
  return normalizeForSearch(parts.join(' '));
}

export function buildCommandItems({
  lang,
  mode,
  dict,
  projects = PROJECTS,
  links = SITE_LINKS,
}: BuildCommandItemsOptions): readonly CommandEntry[] {
  const orderedProjects = orderProjectsForMode(projects, mode);
  const projectEntries: CommandEntry[] = orderedProjects.map((project) => {
    const primaryMetricId = project.framing[mode].cardMetricIds[0];
    const primaryMetric = getMetricById(project, primaryMetricId);
    const badge = primaryMetric?.status === 'pending' ? undefined : primaryMetric?.display;

    return {
      id: `project:${project.slug}`,
      group: 'projects',
      label: project.title.en,
      subtitle: stripBackticks(project.archetype.en),
      ...(badge ? { badge } : {}),
      icon: 'chapter',
      searchText: buildProjectSearchText(project),
      action: {
        kind: 'navigate',
        href: pathFor(lang, mode, project.slug),
      },
    };
  });

  const actionEntries: CommandEntry[] = [
    {
      id: 'action:copy-email',
      group: 'actions',
      label: dict.command.actionCopyEmail,
      subtitle: links.email,
      icon: 'copy',
      searchText: normalizeForSearch(`${dict.command.actionCopyEmail} ${links.email} email contact copy`),
      action: { kind: 'copy-email', email: links.email },
    },
  ];

  const cvHref = links.cv.en;
  if (cvHref) {
    actionEntries.push({
      id: 'action:cv',
      group: 'actions',
      label: dict.hero.ctaDownloadCv,
      subtitle: PROFILE.name.en,
      icon: 'cv',
      searchText: normalizeForSearch(`${dict.hero.ctaDownloadCv} cv resume pdf`),
      action: { kind: 'open-external', href: cvHref },
    });
  }

  const linkEntries: CommandEntry[] = [
    {
      id: 'link:github',
      group: 'links',
      label: dict.hero.ctaGithub,
      subtitle: links.github.replace(/^https?:\/\//, ''),
      icon: 'github',
      searchText: normalizeForSearch(`${dict.hero.ctaGithub} github code repos`),
      action: { kind: 'open-external', href: links.github },
    },
    {
      id: 'link:linkedin',
      group: 'links',
      label: dict.hero.ctaLinkedin,
      subtitle: links.linkedin.replace(/^https?:\/\//, ''),
      icon: 'linkedin',
      searchText: normalizeForSearch(`${dict.hero.ctaLinkedin} linkedin profile`),
      action: { kind: 'open-external', href: links.linkedin },
    },
    {
      id: 'link:whatsapp',
      group: 'links',
      label: dict.hero.ctaWhatsapp,
      subtitle: links.phone.display,
      icon: 'external',
      searchText: normalizeForSearch(`${dict.hero.ctaWhatsapp} whatsapp phone chat message`),
      action: { kind: 'open-external', href: links.phone.whatsapp },
    },
  ];

  for (const freelance of getActiveFreelanceLinks(dict, links.freelance)) {
    linkEntries.push({
      id: `link:${freelance.key}`,
      group: 'links',
      label: freelance.label,
      subtitle: freelance.href.replace(/^https?:\/\//, ''),
      icon: 'external',
      searchText: normalizeForSearch(`${freelance.label} ${freelance.key} freelance hire`),
      action: { kind: 'open-external', href: freelance.href },
    });
  }

  return [...projectEntries, ...actionEntries, ...linkEntries];
}

export function filterCommandItems(
  items: readonly CommandEntry[],
  query: string,
): readonly CommandEntry[] {
  const trimmed = query.trim();
  if (trimmed.length === 0) return items;
  return items.filter((item) => matchesSearchQuery(item.searchText, trimmed));
}

export interface FormattedResultCount {
  readonly countText: string | null;
  readonly label: string;
}

export function formatCommandResultCount(
  count: number,
  _lang: Locale,
  dict: Dictionary,
): FormattedResultCount {
  return {
    countText: String(count),
    label: count === 1 ? dict.command.resultsOne : dict.command.resultsMany,
  };
}
