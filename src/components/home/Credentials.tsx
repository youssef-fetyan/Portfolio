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
      className="scroll-mt-20 border-t border-line py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="space-y-2">
          <h2 id="credentials-heading" className="text-xl font-bold tracking-[-0.02em] text-fg">
            {dict.credentials.heading}
          </h2>
          <p className="text-[13.5px] leading-[1.68] text-fg-muted">
            Computer Science &amp; AI undergraduate paired with selective national data engineering
            scholarships.
          </p>
        </div>

        <ol className="divide-y divide-line border-y border-line">
          <li className="grid gap-2 py-5 sm:grid-cols-[120px_minmax(0,1fr)]">
            <span className="num text-[13px] font-semibold text-accent-text">
              {dict.hero.classOf} {PROFILE.education.graduation}
            </span>
            <div className="space-y-1">
              <h3 className="text-[15px] font-semibold text-fg">
                {PROFILE.education.degree[lang]}
              </h3>
              <p className="text-[13.5px] text-fg-muted">{PROFILE.education.institution[lang]}</p>
            </div>
          </li>

          {PROFILE.certifications.map((cert) => (
            <li
              key={cert.evidence.quote}
              className="grid gap-2 py-5 sm:grid-cols-[120px_minmax(0,1fr)]"
            >
              <span className="num text-[13px] text-fg-subtle">{cert.period}</span>
              <div className="space-y-1">
                <p className="text-[15px] font-semibold text-fg text-pretty">
                  <RichText text={cert.program[lang]} />
                </p>
                <p className="text-[13.5px] text-fg-muted">
                  <RichText text={cert.issuer[lang]} />
                </p>
                {cert.topics.length > 0 ? (
                  <p className="pt-0.5 text-[13px] text-fg-subtle">{cert.topics.join(' · ')}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
