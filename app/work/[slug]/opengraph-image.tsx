import { ImageResponse } from 'next/og';
import { getProject, projects } from '@/content/projects';
import { ogFonts } from '@/lib/og';

export const alt = 'A case study by Kerim Smajlović';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug) ?? projects[0];
  const fonts = await ogFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#050814',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(33,150,243,0.5) 0%, rgba(33,150,243,0) 40%), radial-gradient(circle at 0% 100%, rgba(30,64,190,0.45) 0%, rgba(30,64,190,0) 45%)',
          color: '#e8eef9',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Geist Mono', fontSize: 22, letterSpacing: 3, color: '#a6e1ff' }}>
          CASE STUDY · {project.kind.toUpperCase()} · {project.year}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'Bricolage', fontSize: 150, lineHeight: 0.9, letterSpacing: -5 }}>{project.title}</div>
          <div style={{ marginTop: 28, fontSize: 36, color: '#9aa6c0', maxWidth: 1000 }}>{project.tagline}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Geist Mono', fontSize: 22 }}>
          <div style={{ color: '#c9d4ea' }}>{project.host}</div>
          <div style={{ color: '#75819d' }}>Kerim Smajlović · kerimsmajlovic.dev</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
