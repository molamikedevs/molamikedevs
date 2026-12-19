import { ImageResponse } from 'next/og';

export const alt = 'Lamin Foday, Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#eae6dd',
        color: '#1a1815',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: '#1a1815',
            color: '#eae6dd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          MD
        </div>
        <div style={{ fontSize: 30 }}>Molamike Devs</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: -2 }}>
          I design and build software end to end, from the database schema to
          the screen.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 999,
              background: '#ebc3bd',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            Lamin Foday
          </div>
          <div style={{ fontSize: 28, color: '#5a564f' }}>
            Software Engineer
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
