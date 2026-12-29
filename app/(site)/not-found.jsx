import Link from 'next/link';

export const metadata = { title: 'Page not found | Lowbeam' };

export default function NotFound() {
  return (
    <main id="main" className="wrap section">
      <h1>This page isn’t here</h1>
      <p className="mt-5 max-w-xl">The address may have a typo, or the page may have moved.</p>
      <Link href="/" className="button button-main mt-8">
        Go to the home page
      </Link>
    </main>
  );
}
