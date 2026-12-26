import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { getThemeBySlug } from '@/lib/themes';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug');
  const theme = slug ? getThemeBySlug(slug) : undefined;

  const title = theme
    ? `${theme.name} — ${theme.niche}`
    : 'Shopify Themes & Stores for Sale';
  const subtitle = theme
    ? theme.shortDescription
    : 'Browse prebuilt Shopify OS 2.0 storefronts by niche—complete with curated products, mobile checkout styling, and 24-hour Partner transfer.';
  const eyebrow = theme ? `${theme.categoryLabel} · ${theme.badgeLabel}` : 'SHOPIFY OS 2.0 MARKETPLACE';

  const imgResponse = new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #0B1326 0%, #111D38 55%, #172546 100%)',
          color: '#F8FAFC',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient Orange Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-140px',
            right: '-120px',
            width: '540px',
            height: '540px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(249,115,22,0.28) 0%, rgba(249,115,22,0) 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-180px',
            left: '-100px',
            width: '460px',
            height: '460px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0) 70%)',
            display: 'flex',
          }}
        />

        {/* Top Bar: Brand + Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: '#131F3D',
                border: '2px solid rgba(249, 115, 22, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  fill="rgba(249,115,22,0.28)"
                  stroke="#F97316"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="#F97316"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="#F97316"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontSize: '34px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
              }}
            >
              ShopDeck
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '9999px',
              background: 'rgba(249, 115, 22, 0.14)',
              border: '1px solid rgba(249, 115, 22, 0.38)',
              color: '#FDBA74',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            {eyebrow}
          </div>
        </div>

        {/* Middle Content */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '48px',
            marginTop: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              maxWidth: '680px',
            }}
          >
            <div
              style={{
                fontSize: '58px',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: '23px',
                lineHeight: 1.45,
                color: '#CBD5E1',
                maxWidth: '640px',
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Right Highlight Card */}
          <div
            style={{
              width: '340px',
              borderRadius: '20px',
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '9999px', background: '#FB7185' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '9999px', background: '#FBBF24' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '9999px', background: '#34D399' }} />
              <span style={{ marginLeft: '8px', fontSize: '13px', color: '#94A3B8' }}>
                {theme ? theme.demoDomain : 'shopdeck.store'}
              </span>
            </div>

            {theme ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    fontSize: '42px',
                    fontWeight: 800,
                    color: '#FB923C',
                  }}
                >
                  {theme.priceLabel}
                </div>
                <div style={{ fontSize: '17px', color: '#E2E8F0' }}>
                  {theme.metricLabel} · {theme.deliveryLabel}
                </div>
                <div
                  style={{
                    marginTop: '6px',
                    padding: '12px 18px',
                    borderRadius: '9999px',
                    background: '#F97316',
                    color: '#FFFFFF',
                    fontSize: '16px',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  Inspect Live Demo →
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { name: 'CrochetAura', price: '$89', tag: 'New Theme' },
                  { name: 'Veloce Brew', price: '$119', tag: 'Best Seller' },
                  { name: 'Heart Bloom', price: '$149', tag: 'First Sales' },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: 'rgba(30, 41, 59, 0.85)',
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '16px', fontWeight: 700, color: '#F8FAFC' }}>
                        {item.name}
                      </span>
                      <span style={{ fontSize: '13px', color: '#94A3B8' }}>{item.tag}</span>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: 700, color: '#FB923C' }}>
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.18)',
            paddingTop: '22px',
            fontSize: '18px',
            color: '#CBD5E1',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
            <span style={{ fontWeight: 700, color: '#FFFFFF' }}>40+ Niche Themes</span>
            <span style={{ fontWeight: 700, color: '#FFFFFF' }}>24h Partner Transfer</span>
            <span style={{ fontWeight: 700, color: '#FFFFFF' }}>4.9/5 Buyer Rating</span>
          </div>
          <span style={{ color: '#FB923C', fontWeight: 700 }}>From $89 · One-Time Purchase</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );

  const arrayBuffer = await imgResponse.arrayBuffer();

  return new Response(arrayBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'image/png',
      'Content-Length': String(arrayBuffer.byteLength),
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
