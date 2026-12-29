import '../globals.css';
import Analytics from '@/components/Analytics';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function SiteLayout({ children }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to the main content
      </a>
      <Header />
      {children}
      <Footer />
      <Analytics />
    </>
  );
}
