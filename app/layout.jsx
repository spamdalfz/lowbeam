import localFont from 'next/font/local';
import { site } from '@/lib/site';

const overpass = localFont({
  src: './fonts/overpass.woff2',
  weight: '100 900',
  variable: '--font-overpass',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>{children}</body>
    </html>
  );
}
