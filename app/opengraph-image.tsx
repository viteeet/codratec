import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'CODRATEC — Software House. Software feito para resolver.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          background: '#070b14',
          color: '#f8fafc',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#7dd3fc' }}>
          CODRATEC SOFTWARE HOUSE
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
            Software feito para resolver.
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#cbd5e1', maxWidth: 900 }}>
            Sistemas, dados, automação e inteligência artificial para empresas.
          </div>
        </div>
      </div>
    ),
    size
  );
}
