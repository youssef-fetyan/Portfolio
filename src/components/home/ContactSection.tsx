'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, MessageCircle } from 'lucide-react';
import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import { PROFILE } from '@/content/profile';
import { useApp, useDict, useT } from '@/context/hooks';
import { copyToClipboard } from '@/lib/clipboard';
import { getActiveFreelanceLinks, type ActiveLinkItem } from '@/lib/project-helpers';

export function ContactSection() {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(SITE_LINKS.email);
    setCopyState(ok ? 'copied' : 'error');
    setToastMessage(ok ? dict.contact.toastEmailCopied : dict.contact.toastCopyFailed);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      setToastMessage(null);
      timerRef.current = null;
    }, 2800);
  }, [dict.contact.toastCopyFailed, dict.contact.toastEmailCopied]);

  const isClient = prefs.mode === 'client';
  const cvUrl = SITE_LINKS.cv[prefs.lang];
  const mailtoHref = getMailtoUrl(
    isClient ? dict.contact.mailtoSubjectClient : dict.contact.mailtoSubjectRecruiter,
  );
  const externalProfiles: readonly ActiveLinkItem[] = [
    { key: 'github', href: SITE_LINKS.github, label: dict.hero.ctaGithub },
    { key: 'linkedin', href: SITE_LINKS.linkedin, label: dict.hero.ctaLinkedin },
    ...getActiveFreelanceLinks(dict),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 space-y-6 border-t border-line pt-8 sm:pt-10"
    >
      <div className="space-y-2">
        <h2
          id="contact-heading"
          className="font-display text-[1.95rem] leading-[1.15] font-semibold text-fg rtl:text-[2.05rem] rtl:leading-[1.26] rtl:font-bold"
        >
          {dict.contact.heading}
        </h2>
        <p className="max-w-[58ch] text-sm leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
          {isClient ? dict.contact.clientLead : dict.contact.recruiterLead}
        </p>
      </div>

      <dl className="divide-y divide-line border-y border-line text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <dt className="text-[13px] text-fg-subtle">{dict.contact.emailLabel}</dt>
          <dd className="flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="font-medium text-fg transition-colors hover:text-accent-text hover:underline hover:decoration-accent hover:underline-offset-4"
            >
              <bdi dir="ltr">{SITE_LINKS.email}</bdi>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line-strong bg-surface px-2.5 text-[13px] font-medium text-fg-muted transition-colors hover:border-accent hover:text-fg sm:min-h-[30px]"
            >
              {copyState === 'copied' ? (
                <Check size={13} strokeWidth={1.8} aria-hidden="true" className="text-accent-text" />
              ) : (
                <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span>{copyState === 'copied' ? dict.contact.copiedEmail : dict.contact.copyEmail}</span>
            </button>
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <dt className="text-[13px] text-fg-subtle">{dict.contact.phoneLabel}</dt>
          <dd className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${SITE_LINKS.phone.tel}`}
              className="num text-fg-muted transition-colors hover:text-fg"
            >
              <bdi dir="ltr">{SITE_LINKS.phone.display}</bdi>
            </a>
            <a
              href={SITE_LINKS.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-surface px-2.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[30px]"
            >
              <MessageCircle size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>{dict.hero.ctaWhatsapp}</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
            </a>
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <dt className="text-[13px] text-fg-subtle">{dict.contact.locationLabel}</dt>
          <dd className="text-fg-muted">{t(PROFILE.location)}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center gap-4 text-sm text-fg-muted">
        {externalProfiles.map((item) => (
          <a
            key={item.key}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-accent-text sm:min-h-0"
          >
            <span>{item.label}</span>
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
          </a>
        ))}

        {cvUrl ? (
          <a
            href={cvUrl}
            download
            className="inline-flex min-h-[44px] items-center gap-1.5 text-fg transition-colors hover:text-accent-text sm:min-h-0"
          >
            <Download size={13} strokeWidth={1.6} aria-hidden="true" />
            <span>{dict.hero.ctaDownloadCv}</span>
          </a>
        ) : null}
      </div>

      <div role="status" aria-live="polite" className="min-h-[20px] text-[13px] text-accent-text">
        {toastMessage ?? ''}
      </div>
    </section>
  );
}
