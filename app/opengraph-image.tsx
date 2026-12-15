import { ImageResponse } from 'next/og';
import { ogFonts, ogPortrait } from '@/lib/og';

export const alt = 'Kerim Smajlović, full-stack and Shopify developer: I build e-commerce, from storefront to payout.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The share card mirrors the hero poster: the first name huge in the background, the portrait in front. */
export default async function Image() {
  const [fonts, portrait] = await Promise.all([ogFonts(), ogPortrait()]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#050814',
          backgroundImage:
            'radial-gradient(ellipse at 76% 100%, rgba(33,150,243,0.5) 0%, rgba(33,150,243,0) 45%), radial-gradient(circle at 8% 0%, rgba(30,64,190,0.45) 0%, rgba(30,64,190,0) 45%)',
          color: '#e8eef9',
          fontFamily: 'Geist',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 6,
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            fontFamily: 'Bricolage',
            fontSize: 300,
            lineHeight: 1,
            letterSpacing: -9,
            color: 'rgba(166,225,255,0.13)',
          }}
        >
          KERIM
        </div>

        <img src={portrait} alt="" width={420} height={589} style={{ position: 'absolute', right: 80, bottom: -30 }} />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '60px 0 60px 72px', width: 720 }}>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 22, color: '#9aa6c0' }}>kerimsmajlovic.dev</div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 26, color: '#a6e1ff' }}>Kerim Smajlović, full-stack &amp; Shopify developer</div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 18,
                fontFamily: 'Bricolage',
                fontSize: 74,
                lineHeight: 1,
                letterSpacing: -2,
              }}
            >
              <span>I build e-commerce,</span>
              <span>from storefront</span>
              <span style={{ display: 'flex' }}>
                to&nbsp;<span style={{ color: '#4fb0ff' }}>payout.</span>
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, fontFamily: 'Geist Mono', fontSize: 19 }}>
            {['120,000+ merchants', 'Shopify', 'Stripe Connect'].map((label) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  lineHeight: 1,
                  padding: '12px 18px',
                  borderRadius: 999,
                  border: '1px solid rgba(166,200,255,0.22)',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#c9d4ea',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
