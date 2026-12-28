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
        background: '#2b3fe0',
        color: '#ffffff',
      }}
    >
      <div style={{ fontSize: 34 }}>Molamike Devs</div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 84,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        <div>I teach English, and I build</div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          the
          <div
            style={{
              display: 'flex',
              margin: '0 22px',
              padding: '0 14px',
              borderRadius: 8,
              background: '#ffe45c',
              color: '#10163f',
            }}
          >
            software
          </div>
          my students
        </div>
        <div>learn on.</div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 28,
          borderTop: '6px solid #ffffff',
          fontSize: 34,
        }}
      >
        <div>Lamin Foday</div>
        <div>Software Engineer</div>
      </div>
    </div>,
    size,
  );
}
