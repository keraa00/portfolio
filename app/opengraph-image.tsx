import { ImageResponse } from 'next/og';
import { ogFonts, ogPortrait } from '@/lib/og';

export const alt = 'Kerim Smajlović, full-stack and Shopify developer: I build e-commerce, from storefront to payout.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
            'radial-gradient(circle at 78% 42%, rgba(33,150,243,0.55) 0%, rgba(33,150,243,0) 38%), radial-gradient(circle at 8% 0%, rgba(30,64,190,0.5) 0%, rgba(30,64,190,0) 45%)',
          color: '#e8eef9',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 0 60px 72px', width: 760 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 52,
                height: 52,
                borderRadius: 26,
                background: 'linear-gradient(180deg, #2a8af0, #1257b5)',
                fontFamily: 'Bricolage',
                fontSize: 22,
                color: '#fff',
              }}
            >
              KS
            </div>
            <div style={{ fontFamily: 'Geist Mono', fontSize: 22, color: '#9aa6c0' }}>kerimsmajlovic.dev</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontFamily: 'Geist Mono', fontSize: 18, letterSpacing: 2, color: '#a6e1ff' }}>
              KERIM SMAJLOVIĆ · FULL-STACK & SHOPIFY DEVELOPER
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 22,
                fontFamily: 'Bricolage',
                fontSize: 78,
                lineHeight: 0.98,
                letterSpacing: -2.5,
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

        <div
          style={{
            position: 'absolute',
            right: 40,
            top: 70,
            width: 480,
            height: 480,
            borderRadius: 240,
            border: '1.5px solid rgba(166,225,255,0.35)',
            background: 'radial-gradient(circle at 30% 25%, rgba(166,225,255,0.28), rgba(33,150,243,0.12) 55%, rgba(8,20,48,0.35))',
          }}
        />
        <img src={portrait} alt="" width={420} height={589} style={{ position: 'absolute', right: 70, bottom: -40 }} />
      </div>
    ),
    { ...size, fonts },
  );
}
