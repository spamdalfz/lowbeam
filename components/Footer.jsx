import Link from 'next/link';
import { site } from '@/lib/site';
import CtaLink from './CtaLink';

export default function Footer() {
  const link = 'inline-block py-1 font-semibold underline underline-offset-4';

  return (
    <footer className="bg-night py-12 text-base text-white">
      <div className="wrap flex flex-wrap justify-between gap-x-12 gap-y-6">
        <p className="max-w-xl">
          {site.author} built this site with Next.js and Sanity to show how he works. Lowbeam is made up, and so
          are the alerts and clients on this page.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/for-msps" className={link}>
            For MSPs
          </Link>
          <CtaLink intent="demo" location="footer" className={link}>
            Book a demo
          </CtaLink>
          <a href={site.repo} className={link}>
            Code on GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
