import { SITE_LINKS, getMailtoUrl } from '@/config/links';
import type { Dictionary } from '@/i18n/dictionaries/en';

export interface SiteFooterProps {
  readonly dict: Dictionary;
}

export function SiteFooter({ dict }: SiteFooterProps) {
  const mailtoHref = getMailtoUrl(dict.contact.mailtoSubjectRecruiter);

  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-sm font-medium text-fg-muted">{dict.footer.rights}</p>
          <span aria-hidden="true" className="text-fg-subtle">
            ·
          </span>
          <p className="text-[13px] text-fg-subtle">{dict.hero.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[13px] text-fg-muted">
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent-text sm:min-h-0"
          >
            {dict.footer.github}
          </a>
          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent-text sm:min-h-0"
          >
            {dict.footer.linkedin}
          </a>
          <a
            href={SITE_LINKS.phone.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent-text sm:min-h-0"
          >
            {dict.hero.ctaWhatsapp}
          </a>
          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent-text sm:min-h-0"
          >
            {SITE_LINKS.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
