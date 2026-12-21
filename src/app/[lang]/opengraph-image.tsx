import { ImageResponse } from 'next/og';
import { LOCALES } from '@/config/site';
import { PROFILE } from '@/content/profile';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export const dynamic = 'force-static';

export function generateStaticParams(): Array<{ lang: string }> {
  return LOCALES.map((lang) => ({ lang }));
}

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = `${PROFILE.name.en} — ${PROFILE.identity.recruiter.en}`;

export default async function OpenGraphImage({
  params,
}: {
  readonly params: Promise<{ readonly lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : 'en';
  const enDict = getDictionary('en');
  const localeBadge = lang === 'ar' ? 'AR / EN · RTL' : 'EN / AR · LTR';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B121D',
          color: '#EFEBE2',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #283040',
            paddingBottom: '24px',
            fontSize: '22px',
            color: '#B9BEC7',
          }}
        >
          <span style={{ color: '#EFEBE2', fontWeight: 700 }}>{PROFILE.name.en}</span>
          <span>
            {PROFILE.location.en} · {localeBadge}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '62px', fontWeight: 700, lineHeight: 1.08, color: '#EFEBE2' }}>
            {enDict.hero.tagline}
          </div>
          <div style={{ fontSize: '28px', color: '#DBB87E', fontWeight: 500 }}>
            {PROFILE.identity.recruiter.en}
          </div>
          <div style={{ fontSize: '22px', color: '#B9BEC7', lineHeight: 1.45 }}>
            Kafka · Spark · PostGIS · Airflow · SQL Server SSIS · Oracle PL/SQL · Power BI
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #283040',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#999FA9',
            fontFamily: 'monospace',
          }}
        >
          <span style={{ color: '#DBB87E' }}>170,078 = 165,479 + 4,599</span>
          <span>~46.5M AIS rows · £3,302,897.96 · $435.8M</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
