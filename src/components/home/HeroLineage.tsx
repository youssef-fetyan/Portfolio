'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import {
  DEFAULT_LINEAGE_NODE_ID,
  LINEAGE_NODES,
  type LineageNode,
} from '@/content/lineage-hero';
import { PROFILE } from '@/content/profile';
import { useDict } from '@/context/hooks';
import { copyToClipboard } from '@/lib/clipboard';
import { cn } from '@/lib/cn';
import { HeroLineageDesktop } from './HeroLineageDesktop';
import { HeroLineageMobile } from './HeroLineageMobile';

export function HeroLineage() {
  const dict = useDict();
  const initialNode: LineageNode | undefined =
    LINEAGE_NODES.find((n) => n.id === DEFAULT_LINEAGE_NODE_ID) ?? LINEAGE_NODES[0];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialNode?.id ?? DEFAULT_LINEAGE_NODE_ID,
  );
  const activeNode =
    LINEAGE_NODES.find((n) => n.id === selectedNodeId) ?? initialNode;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(SITE_LINKS.email);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2200);
  }, []);

  if (!activeNode) return null;

  const handleSelectNode = (node: LineageNode) => {
    setSelectedNodeId(node.id);
  };

  const cvUrl = SITE_LINKS.cv.en;
  const mailtoHref = getMailtoUrl(dict.contact.mailtoSubjectRecruiter);

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-line pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
          <span className="inline-flex items-center gap-2 font-medium text-verified">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-verified" />
            <span>{dict.hero.recruiterAvailability}</span>
          </span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span className="text-fg-subtle">
            {PROFILE.location.en} · {dict.hero.classOf}{' '}
            <span className="num">{PROFILE.education.graduation}</span>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:items-end">
          <h1
            id="hero-heading"
            className="text-[2.25rem] leading-[1.06] font-bold tracking-[-0.03em] text-fg text-pretty sm:text-[3.35rem]"
          >
            Data systems where nothing gets dropped silently.
          </h1>

          <div className="space-y-4 lg:pb-1">
            <p className="text-[15px] leading-[1.68] text-fg-muted text-pretty">
              {PROFILE.identity.recruiter.en} — from{' '}
              <span className="font-medium text-fg">Kafka &amp; Spark</span> streaming and{' '}
              <span className="font-medium text-fg">Airflow</span> warehouses to{' '}
              <span className="font-medium text-fg">Oracle</span> concurrency internals and{' '}
              <span className="font-medium text-fg">Power BI</span>. Select any stage below to
              inspect verified numbers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#architecture"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-cta px-4 text-[13px] font-semibold text-cta-fg transition-colors duration-150 hover:bg-cta-hover sm:min-h-[38px]"
              >
                Explore case studies
              </a>

              <a
                href={mailtoHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-line-strong bg-surface px-3.5 text-[13px] font-medium text-fg transition-colors duration-150 hover:border-accent hover:text-accent-text sm:min-h-[38px]"
              >
                {dict.hero.ctaEmail}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line bg-surface px-3 text-[13px] font-medium text-fg-muted transition-colors duration-150 hover:border-line-strong hover:text-fg sm:min-h-[38px]"
              >
                {copied ? (
                  <Check size={13} strokeWidth={1.8} aria-hidden="true" className="text-verified" />
                ) : (
                  <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                )}
                <span>{copied ? dict.contact.copiedEmail : 'Copy email'}</span>
              </button>

              {cvUrl ? (
                <a
                  href={cvUrl}
                  download
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-surface px-3.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[38px]"
                >
                  <Download size={13} strokeWidth={1.6} aria-hidden="true" />
                  <span>{dict.hero.ctaDownloadCv}</span>
                </a>
              ) : null}

              <div className="flex items-center gap-3 ps-1 text-[13px] font-medium text-fg-muted">
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-0.5 transition-colors hover:text-accent-text sm:min-h-0"
                >
                  <span>{dict.hero.ctaGithub}</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-0.5 transition-colors hover:text-accent-text sm:min-h-0"
                >
                  <span>{dict.hero.ctaLinkedin}</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <HeroLineageDesktop activeNode={activeNode} onSelect={handleSelectNode} />
          <HeroLineageMobile activeNode={activeNode} onSelect={handleSelectNode} />

          <div
            aria-live="polite"
            className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-line-strong bg-surface px-5 py-4"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-semibold text-fg">{activeNode.inspectorTitle}</p>
              <p className="text-[13px] text-fg-subtle">Source: {activeNode.sourceLabel}</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {activeNode.telemetry.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-fg-subtle">{item.label}</p>
                  <p
                    className={cn(
                      'num whitespace-nowrap text-sm font-semibold',
                      item.tone === 'verified'
                        ? 'text-verified'
                        : item.tone === 'danger'
                          ? 'text-danger'
                          : 'text-fg',
                    )}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href={`/work/${activeNode.projectSlug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[13px] font-semibold text-accent-text transition-colors hover:underline sm:min-h-0"
            >
              <span>Open case study</span>
              <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
