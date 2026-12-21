'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, MessageCircle } from 'lucide-react';
import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import { CLIENT_LEDGER, RECRUITER_LEDGER, type LedgerEntry } from '@/content/hero-ledger';
import { PROFILE } from '@/content/profile';
import { useApp, useDict, useT } from '@/context/hooks';
import { getMetricById, getOrderedProjects, getSpotlightProjects } from '@/data/projects';
import { pathFor } from '@/i18n/config';
import { cn } from '@/lib/cn';
import { getActiveFreelanceLinks, shortProjectTitle, type ActiveLinkItem } from '@/lib/project-helpers';
import { RichText } from '@/components/primitives/RichText';
import { HeroLedgerDesktop } from './HeroLedgerDesktop';
import { HeroLedgerMobile } from './HeroLedgerMobile';
import type { ReceiptSelection } from './receipt-types';

export interface HeroLedgerProps {
  readonly onSelectReceipt: (receipt: ReceiptSelection) => void;
}

export function HeroLedger({ onSelectReceipt }: HeroLedgerProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const isClient = prefs.mode === 'client';
  const defaultEntry = isClient ? CLIENT_LEDGER.master : RECRUITER_LEDGER.master;
  const [selectedByMode, setSelectedByMode] = useState<
    Readonly<Record<'recruiter' | 'client', LedgerEntry | null>>
  >({ recruiter: null, client: null });

  const activeEntry = selectedByMode[prefs.mode] ?? defaultEntry;

  const handleSelectEntry = useCallback(
    (entry: LedgerEntry) => {
      setSelectedByMode((prev) => ({ ...prev, [prefs.mode]: entry }));
      onSelectReceipt({
        id: entry.id,
        display: entry.value,
        label: entry.label,
        detail: entry.detail,
        evidence: entry.evidence,
      });
    },
    [onSelectReceipt, prefs.mode],
  );

  // Dynamically build the cross-system proof strip directly from the registry (zero hardcoded slugs)
  const scopeItems = useMemo(() => {
    const ordered = getOrderedProjects(prefs.mode);
    const spotlights = getSpotlightProjects();
    const list = isClient ? ordered.slice(0, 3) : [...ordered.slice(0, 2), ...spotlights.slice(0, 1)];
    return list.map((project) => {
      const primaryMetricId = project.framing[prefs.mode].cardMetricIds[0];
      const metric = getMetricById(project, primaryMetricId);
      return {
        slug: project.slug,
        title: shortProjectTitle(t(project.title)),
        metricDisplay: metric?.display ?? null,
        metricUnit: metric?.shortUnit ? t(metric.shortUnit) : null,
      };
    });
  }, [isClient, prefs.mode, t]);

  const headline = isClient ? dict.hero.clientTagline : dict.hero.tagline;
  const role = isClient ? dict.hero.clientRole : dict.hero.recruiterRole;
  const lead = isClient ? dict.hero.clientLead : dict.hero.recruiterLead;
  const cvUrl = SITE_LINKS.cv[prefs.lang];
  const mailtoHref = getMailtoUrl(
    isClient ? dict.contact.mailtoSubjectClient : dict.contact.mailtoSubjectRecruiter,
  );

  const secondaryLinks: readonly ActiveLinkItem[] = [
    { key: 'github', href: SITE_LINKS.github, label: dict.hero.ctaGithub },
    { key: 'linkedin', href: SITE_LINKS.linkedin, label: dict.hero.ctaLinkedin },
    ...getActiveFreelanceLinks(dict),
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col gap-7 border-b border-line pt-7 pb-10 sm:gap-8 sm:pt-10 sm:pb-12"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-12">
        <div className="space-y-3.5">
          <p className="text-[0.95rem] font-medium text-accent-text sm:text-base">
            <RichText text={role} />
          </p>

          <h1
            id="hero-heading"
            className="font-display max-w-[22ch] text-[2.35rem] leading-[1.08] font-semibold text-fg text-pretty sm:text-[3.25rem] rtl:text-[2.5rem] rtl:leading-[1.22] rtl:font-bold sm:rtl:text-[3.45rem]"
          >
            {headline}
          </h1>

          <p className="max-w-[62ch] text-[0.95rem] leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
            <RichText text={lead} />
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[13px] text-fg-subtle">
            <span className="font-medium text-fg-muted">
              {isClient ? dict.hero.scopeLabelClient : dict.hero.scopeLabelRecruiter}:
            </span>
            {scopeItems.map((item) => (
              <Link
                key={item.slug}
                href={pathFor(prefs.lang, prefs.mode, item.slug)}
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-fg-muted transition-colors hover:text-accent-text sm:min-h-0"
              >
                <span className="decoration-line-strong underline-offset-4 group-hover:underline group-hover:decoration-accent">
                  {item.title}
                </span>
                {item.metricDisplay ? (
                  <span className="inline-flex items-baseline gap-1 whitespace-nowrap">
                    <span className="num font-semibold text-accent-text">
                      <bdi dir="ltr">{item.metricDisplay}</bdi>
                    </span>
                    {item.metricUnit ? (
                      <span className="text-fg-subtle">{item.metricUnit}</span>
                    ) : null}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3.5 lg:border-s lg:border-line lg:ps-6">
          {!isClient ? (
            <p className="text-[13px] font-medium text-accent-text">
              {dict.hero.recruiterAvailability}
            </p>
          ) : null}

          <p className="text-[13px] text-fg-subtle">
            {t(PROFILE.location)}
            {!isClient ? (
              <>
                {' '}
                · {dict.hero.classOf}{' '}
                <span className="num">
                  <bdi dir="ltr">{PROFILE.education.graduation}</bdi>
                </span>
              </>
            ) : null}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-cta px-4 text-sm font-medium text-cta-fg transition-colors duration-150 hover:bg-cta-hover sm:min-h-[38px]"
            >
              {dict.hero.ctaEmail}
            </a>

            {isClient ? (
              <a
                href={SITE_LINKS.phone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-surface px-3.5 text-sm font-medium text-fg transition-colors duration-150 hover:border-accent hover:text-accent-text sm:min-h-[38px]"
              >
                <MessageCircle size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{dict.hero.ctaWhatsapp}</span>
              </a>
            ) : null}

            {cvUrl ? (
              <a
                href={cvUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong px-3.5 text-sm font-medium text-fg transition-colors duration-150 hover:border-accent hover:text-accent-text sm:min-h-[38px]"
              >
                <Download size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{dict.hero.ctaDownloadCv}</span>
              </a>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fg-muted">
            {secondaryLinks.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors duration-150 hover:text-accent-text sm:min-h-0"
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[10px] border border-line bg-surface px-4 py-5 sm:px-7 sm:py-6">
        <HeroLedgerDesktop activeEntry={activeEntry} onSelect={handleSelectEntry} />
        <HeroLedgerMobile activeEntry={activeEntry} onSelect={handleSelectEntry} />

        <div
          aria-live="polite"
          className="mt-4 flex flex-col justify-between gap-2 border-t border-line pt-3.5 text-[13px] sm:flex-row sm:items-baseline"
        >
          <div className="max-w-[68ch]">
            <p className="text-fg-muted text-pretty">
              <span
                className={cn(
                  'me-2 font-semibold text-accent-text',
                  !isClient && 'num',
                )}
              >
                <bdi dir="ltr">{activeEntry.code}</bdi>
              </span>
              <RichText text={t(activeEntry.detail)} />
            </p>
          </div>
          <span className="hidden shrink-0 text-fg-subtle sm:inline">{dict.hero.ledgerHint}</span>
          <span className="shrink-0 text-fg-subtle sm:hidden">{dict.hero.ledgerHintMobile}</span>
        </div>
      </div>
    </section>
  );
}
