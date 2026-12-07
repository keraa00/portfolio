import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';

export default function NotFound() {
  return (
    <main id="main" className="container-x grid min-h-[80dvh] place-items-center pt-24">
      <div className="glass max-w-xl rounded-[2rem] p-10 text-center md:p-14">
        <p className="eyebrow">404 · Out of stock</p>
        <h1 className="display mt-4 text-5xl font-bold leading-none text-fg md:text-6xl">This page isn’t on the shelf.</h1>
        <p className="mt-5 text-muted">The link may be old, or the page has moved.</p>
        <Link href="/" className="btn btn-primary mt-8">
          <LuArrowLeft aria-hidden="true" className="size-4" />
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
