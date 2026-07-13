import { ImageResponse } from 'next/og';
import { getSiteConfig } from '@/lib/content';

export const runtime = 'nodejs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  const site = getSiteConfig();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0d1214',
          padding: '64px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#3fbfae' }} />
          <span style={{ fontSize: 22, color: '#a3ada9', letterSpacing: 2, textTransform: 'uppercase' }}>
            {site.heroEyebrow}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 64, color: '#e9ebe7', fontWeight: 700, lineHeight: 1.1 }}>{site.name}</span>
          <span style={{ fontSize: 30, color: '#3fbfae', marginTop: 16 }}>{site.role}</span>
        </div>

        <div style={{ display: 'flex', gap: 40 }}>
          {site.ledger.slice(0, 3).map((entry) => (
            <div key={entry.label} style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 26, color: '#e9ebe7', fontWeight: 600 }}>{entry.value}</span>
              <span style={{ fontSize: 16, color: '#7a827e', textTransform: 'uppercase', letterSpacing: 1 }}>
                {entry.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
