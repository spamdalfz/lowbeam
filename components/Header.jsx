import Link from 'next/link';
import CtaLink from './CtaLink';
import Logo from './Logo';

export default function Header() {
  return (
    <header>
      <p className="bg-dawn px-5 py-2 text-center text-base leading-snug">
        Lowbeam isn’t a real product. This site is a portfolio project by Corey Vasser.
      </p>
      <div className="wrap flex items-center justify-between gap-6 py-5">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-x-5 text-base font-semibold sm:gap-x-8">
          <Link href="/for-msps" className="py-2 hover:underline max-sm:hidden">
            For MSPs
          </Link>
          <CtaLink intent="demo" location="header" className="py-2 hover:underline max-sm:hidden">
            Book a demo
          </CtaLink>
          <CtaLink intent="trial" location="header" className="button button-main">
            Start free trial
          </CtaLink>
        </nav>
      </div>
    </header>
  );
}
