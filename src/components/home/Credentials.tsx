import { PROFILE } from '@/content/profile';
import { RichText } from '@/components/primitives/RichText';
import type { Dictionary } from '@/i18n/dictionaries/en';
import type { Locale } from '@/types/app';

export interface CredentialsProps {
  readonly lang: Locale;
  readonly dict: Dictionary;
}

export function Credentials({ lang, dict }: CredentialsProps) {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-20 border-t border-line pt-8 sm:pt-10"
    >
      <h2 id="credentials-heading" className="mb-6 text-[13px] font-medium text-fg-subtle">
        {dict.credentials.heading}
      </h2>

      <ol className="space-y-6 border-s border-line ps-5">
        <li className="space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[0.95rem] font-semibold text-fg">
              {PROFILE.education.degree[lang]}
            </h3>
            <span className="shrink-0 text-[13px] text-accent-text">
              {dict.hero.classOf}{' '}
              <span className="num">
                <bdi dir="ltr">{PROFILE.education.graduation}</bdi>
              </span>
            </span>
          </div>
          <p className="text-sm text-fg-muted">{PROFILE.education.institution[lang]}</p>
        </li>

        {PROFILE.certifications.map((cert) => (
          <li key={cert.evidence.quote} className="space-y-1.5 border-t border-line/60 pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[0.95rem] font-medium text-fg text-pretty">
                <RichText text={cert.program[lang]} />
              </p>
              <span className="num shrink-0 text-[13px] text-fg-subtle">
                <bdi dir="ltr">{cert.period}</bdi>
              </span>
            </div>

            <p className="text-sm text-fg-muted">
              <RichText text={cert.issuer[lang]} />
            </p>

            {cert.topics.length > 0 ? (
              <p className="text-[13px] leading-[1.6] text-fg-subtle">
                <bdi dir="ltr">{cert.topics.join(' · ')}</bdi>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
