'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, MessageCircle } from 'lucide-react';
import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import { PROFILE } from '@/content/profile';
import { useDict } from '@/context/hooks';
import { copyToClipboard } from '@/lib/clipboard';

export function ContactSection() {
  const dict = useDict();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(SITE_LINKS.email);
    setCopyState(ok ? 'copied' : 'error');
    setToastMessage(ok ? dict.contact.toastEmailCopied : dict.contact.toastCopyFailed);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      setToastMessage(null);
      timerRef.current = null;
    }, 2800);
  }, [dict.contact.toastCopyFailed, dict.contact.toastEmailCopied]);

  const cvUrl = SITE_LINKS.cv.en;
  const mailtoHref = getMailtoUrl(dict.contact.mailtoSubjectRecruiter);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-line bg-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[58ch] space-y-2">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-verified">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-verified" />
              <span>{dict.hero.recruiterAvailability}</span>
            </p>
            <h2
              id="contact-heading"
              className="text-2xl font-bold tracking-[-0.02em] text-fg sm:text-[1.75rem]"
            >
              {dict.contact.heading}
            </h2>
            <p className="text-sm leading-[1.68] text-fg-muted text-pretty">
              {dict.contact.recruiterLead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-cta px-4 text-[13px] font-semibold text-cta-fg transition-colors duration-150 hover:bg-cta-hover sm:min-h-[38px]"
            >
              Email {SITE_LINKS.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line-strong bg-bg px-3.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[38px]"
            >
              {copyState === 'copied' ? (
                <Check size={13} strokeWidth={1.8} aria-hidden="true" className="text-verified" />
              ) : (
                <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span>{copyState === 'copied' ? dict.contact.copiedEmail : dict.contact.copyEmail}</span>
            </button>

            <a
              href={SITE_LINKS.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-bg px-3.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[38px]"
            >
              <MessageCircle size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>{dict.hero.ctaWhatsapp}</span>
              <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-line-strong bg-bg px-3.5 text-[13px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-text sm:min-h-[38px]"
              >
                <Download size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>{dict.hero.ctaDownloadCv}</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-[13px] text-fg-subtle">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{PROFILE.location.en}</span>
            <span aria-hidden="true" className="text-line-strong">
              ·
            </span>
            <a href={`tel:${SITE_LINKS.phone.tel}`} className="num hover:text-fg">
              {SITE_LINKS.phone.display}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-fg-muted">
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-accent-text sm:min-h-0"
            >
              <span>{dict.hero.ctaGithub}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-accent-text sm:min-h-0"
            >
              <span>{dict.hero.ctaLinkedin}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div role="status" aria-live="polite" className="mt-2 min-h-[18px] text-[13px] text-verified">
          {toastMessage ?? ''}
        </div>
      </div>
    </section>
  );
}
