import { ImageResponse } from 'next/og';
import { PROFILE } from '@/content/profile';

export const dynamic = 'force-static';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = `${PROFILE.name.en} — ${PROFILE.identity.recruiter.en}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0F17',
          color: '#E2E8F0',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #1E2A3B',
            paddingBottom: '24px',
            fontSize: '22px',
            color: '#98A6BA',
          }}
        >
          <span style={{ color: '#E2E8F0', fontWeight: 700 }}>{PROFILE.name.en}</span>
          <span>{PROFILE.location.en} · Open to Data Engineering Internships</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '60px', fontWeight: 700, lineHeight: 1.06, color: '#E2E8F0' }}>
            Data systems where nothing gets dropped silently.
          </div>
          <div style={{ fontSize: '26px', color: '#6B9BF2', fontWeight: 500 }}>
            {PROFILE.identity.recruiter.en}
          </div>
          <div style={{ fontSize: '22px', color: '#98A6BA', lineHeight: 1.45 }}>
            Kafka · Spark · PostGIS · Airflow · SQL Server SSIS · Oracle PL/SQL · Power BI
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1E2A3B',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#7C8EA6',
            fontFamily: 'monospace',
          }}
        >
          <span style={{ color: '#5DA892' }}>170,078 = 165,479 + 4,599 (0 drops)</span>
          <span>~46.5M AIS rows · £3,302,897.96 · $435.8M</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
