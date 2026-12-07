import Link from 'next/link';
import { LuArrowUp } from 'react-icons/lu';
import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="container-x pb-28 md:pb-12">
      <div className="flex flex-col gap-4 border-t border-line pt-8 text-sm text-faint md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        {/* <p>Designed and built by {site.firstName} with Next.js and Tailwind CSS.</p> */}
        <Link href="/#top" className="inline-flex items-center gap-1.5 hover:text-fg">
          Back to top
          <LuArrowUp aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </footer>
  );
}
