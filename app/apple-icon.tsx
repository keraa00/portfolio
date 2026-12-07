import { ImageResponse } from 'next/og';
import { Monogram, ogFonts } from '@/lib/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  return new ImageResponse(<Monogram size={size.width} />, { ...size, fonts: await ogFonts() });
}
