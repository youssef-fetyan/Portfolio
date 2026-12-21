import { SITE_LINKS } from '@/config/links';
import type { Dictionary } from '@/i18n/dictionaries/en';
import type { SiteLinks } from '@/types/links';

export interface ActiveLinkItem {
  readonly key: string;
  readonly href: string;
  readonly label: string;
}

export function shortProjectTitle(title: string): string {
  return title.split(/[—:]/)[0]?.trim() ?? title;
}

export function stripBackticks(text: string): string {
  return text.replace(/`/g, '');
}

export function specimenFileName(sourcePath: string): string {
  const parts = sourcePath.split('/');
  return parts[parts.length - 1] ?? sourcePath;
}

export function getActiveFreelanceLinks(
  dict: Dictionary,
  freelance: SiteLinks['freelance'] = SITE_LINKS.freelance,
): readonly ActiveLinkItem[] {
  const candidates: readonly { readonly key: string; readonly href: string | null; readonly label: string }[] = [
    { key: 'upwork', href: freelance.upwork, label: dict.hero.ctaUpwork },
    { key: 'khamsat', href: freelance.khamsat, label: dict.hero.ctaKhamsat },
    { key: 'nafezly', href: freelance.nafezly, label: dict.hero.ctaNafezly },
  ];
  return candidates.filter(
    (item): item is ActiveLinkItem => item.href !== null,
  );
}
