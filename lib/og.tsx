import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const asset = (path: string) => readFile(join(process.cwd(), 'assets', path));

/** Subsetted TTFs for ImageResponse (it can't read woff2). */
export async function ogFonts() {
  const [display, sans, mono] = await Promise.all([
    asset('fonts/BricolageGrotesque-Bold.ttf'),
    asset('fonts/Geist-Medium.ttf'),
    asset('fonts/GeistMono-Medium.ttf'),
  ]);
  return [
    { name: 'Bricolage', data: display, weight: 700 as const, style: 'normal' as const },
    { name: 'Geist', data: sans, weight: 500 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: mono, weight: 500 as const, style: 'normal' as const },
  ];
}

export async function ogPortrait() {
  const data = await asset('og/portrait.png');
  return `data:image/png;base64,${data.toString('base64')}`;
}

/** The KS monogram used for favicons. */
export function Monogram({ size }: { size: number }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: size * 0.28,
        background: 'linear-gradient(180deg, #2a8af0 0%, #1257b5 100%)',
        color: '#ffffff',
        fontFamily: 'Bricolage',
        fontSize: size * 0.46,
        letterSpacing: -size * 0.02,
      }}
    >
      KS
    </div>
  );
}
