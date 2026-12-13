import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') || 'Mumbai Home-Buying Guide & Checklist').slice(0, 120);
  const category = (searchParams.get('category') || 'Buyer Knowledge Hub').slice(0, 40);
  const readTime = (searchParams.get('readTime') || '5 min read').slice(0, 24);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #18312d 0%, #24483f 65%, #122622 100%)',
          color: '#ffffff',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '10px',
            background: 'linear-gradient(90deg, #c86440 0%, #caa66a 100%)',
          }}
        />

        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(202, 166, 106, 0.18)',
              border: '1px solid rgba(202, 166, 106, 0.45)',
              color: '#f4ede1',
              padding: '10px 22px',
              borderRadius: '999px',
              fontSize: '22px',
              fontWeight: 700,
              fontFamily: 'sans-serif',
            }}
          >
            <span>{category}</span>
            <span style={{ opacity: 0.6 }}>&bull;</span>
            <span>{readTime}</span>
          </div>

          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#caa66a',
              fontFamily: 'sans-serif',
              letterSpacing: '0.04em',
            }}
          >
            MM PROPERTIES
          </div>
        </div>

        {/* Main Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            maxWidth: '1020px',
          }}
        >
          <div
            style={{
              fontSize: title.length > 75 ? '48px' : '56px',
              lineHeight: 1.15,
              fontWeight: 700,
              color: '#ffffff',
            }}
          >
            {title}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.16)',
            fontFamily: 'sans-serif',
            fontSize: '20px',
            color: 'rgba(255, 255, 255, 0.82)',
          }}
        >
          <span>Dahisar &bull; Borivali &bull; Kandivali &bull; Malad &bull; Goregaon</span>
          <span style={{ color: '#caa66a', fontWeight: 700 }}>MahaRERA: A51800020919</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
      },
    }
  );
}
