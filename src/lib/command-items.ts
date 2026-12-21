import { SITE_LINKS } from '@/config/links';
import { PROFILE } from '@/content/profile';
import { PROJECTS, getMetricById, getRenderableMetrics } from '@/data/projects';
import { oppositeLocale, pathFor } from '@/i18n/config';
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
    project.framing.recruiter.question.ar,
    project.framing.recruiter.headline.en,
    project.framing.recruiter.headline.ar,
    project.framing.recruiter.summary.en,
    project.framing.recruiter.summary.ar,
    project.framing.client.question.en,
    project.framing.client.question.ar,
    project.framing.client.headline.en,
    project.framing.client.headline.ar,
    project.framing.client.summary.en,
    project.framing.client.summary.ar,
    ...project.stack.flatMap((group) => [group.label.en, group.label.ar, ...group.items]),
    ...renderableMetrics.flatMap((m) => [m.display, m.label.en, m.label.ar]),
    ...(project.assistantHints?.triggers.en ?? []),
    ...(project.assistantHints?.triggers.ar ?? []),
  ];
  return normalizeForSearch(parts.join(' '));
}

export function buildCommandItems({
  lang,
  mode,
  theme,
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
      label: project.title[lang],
      subtitle: stripBackticks(project.archetype[lang]),
      ...(badge ? { badge } : {}),
      icon: 'chapter',
      searchText: buildProjectSearchText(project),
      action: {
        kind: 'navigate',
        href: pathFor(lang, mode, project.slug),
      },
    };
  });

  const nextMode: Mode = mode === 'recruiter' ? 'client' : 'recruiter';
  const nextLang = oppositeLocale(lang);
  const modeLabel =
    nextMode === 'client' ? dict.command.actionSwitchToClient : dict.command.actionSwitchToRecruiter;
  const themeLabel =
    theme === 'dark' ? dict.command.actionSwitchToLight : dict.command.actionSwitchToDark;

  const actionEntries: CommandEntry[] = [
    {
      id: 'action:mode',
      group: 'actions',
      label: modeLabel,
      subtitle: nextMode === 'client' ? PROFILE.identity.client[lang] : PROFILE.identity.recruiter[lang],
      icon: 'mode',
      searchText: normalizeForSearch(
        `${modeLabel} ${dict.modes.recruiter} ${dict.modes.client} recruiter client audience mode للتوظيف للعملاء عرض الجمهور`,
      ),
      action: { kind: 'set-mode', mode: nextMode },
    },
    {
      id: 'action:lang',
      group: 'actions',
      label: dict.command.actionSwitchLang,
      subtitle: dict.command.actionSwitchLangSubtitle,
      icon: 'lang',
      searchText: normalizeForSearch(
        `${dict.command.actionSwitchLang} language english arabic عربي انجليزي لغة rtl ltr`,
      ),
      action: { kind: 'switch-lang', lang: nextLang },
    },
    {
      id: 'action:theme',
      group: 'actions',
      label: themeLabel,
      subtitle: dict.controls.toggleTheme,
      icon: 'theme',
      searchText: normalizeForSearch(
        `${themeLabel} ${dict.controls.toggleTheme} theme dark light mode مظهر داكن فاتح ليلي نهاري`,
      ),
      action: { kind: 'toggle-theme' },
    },
    {
      id: 'action:copy-email',
      group: 'actions',
      label: dict.command.actionCopyEmail,
      subtitle: links.email,
      icon: 'copy',
      searchText: normalizeForSearch(
        `${dict.command.actionCopyEmail} ${links.email} email contact copy بريد ايميل تواصل نسخ`,
      ),
      action: { kind: 'copy-email', email: links.email },
    },
  ];

  const cvHref = links.cv[lang];
  if (cvHref) {
    actionEntries.push({
      id: 'action:cv',
      group: 'actions',
      label: dict.hero.ctaDownloadCv,
      subtitle: PROFILE.name[lang],
      icon: 'cv',
      searchText: normalizeForSearch(
        `${dict.hero.ctaDownloadCv} cv resume pdf السيرة الذاتية سي في`,
      ),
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
      searchText: normalizeForSearch(`${dict.hero.ctaGithub} github code repos جيتهب كود مستودعات`),
      action: { kind: 'open-external', href: links.github },
    },
    {
      id: 'link:linkedin',
      group: 'links',
      label: dict.hero.ctaLinkedin,
      subtitle: links.linkedin.replace(/^https?:\/\//, ''),
      icon: 'linkedin',
      searchText: normalizeForSearch(`${dict.hero.ctaLinkedin} linkedin profile لينكدان`),
      action: { kind: 'open-external', href: links.linkedin },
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
  lang: Locale,
  dict: Dictionary,
): FormattedResultCount {
  if (lang === 'ar') {
    if (count === 1) {
      return { countText: null, label: dict.command.resultsOne };
    }
    if (count === 2) {
      return { countText: null, label: dict.command.resultsTwo };
    }
    const mod100 = count % 100;
    if (count === 0 || (mod100 >= 3 && mod100 <= 10)) {
      return { countText: String(count), label: dict.command.resultsFew };
    }
    return { countText: String(count), label: dict.command.resultsMany };
  }

  return {
    countText: String(count),
    label: count === 1 ? dict.command.resultsOne : dict.command.resultsMany,
  };
}
