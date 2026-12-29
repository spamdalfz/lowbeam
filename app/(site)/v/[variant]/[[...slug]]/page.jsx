import { notFound, permanentRedirect } from 'next/navigation';
import ExperimentView from '@/components/ExperimentView';
import Sections from '@/components/sections';
import StructuredData from '@/components/StructuredData';
import { getPage, getPageList, getRedirect } from '@/lib/content';
import { VARIANTS, applyExperiment, isVariant } from '@/lib/experiment';

// Every landing page on the site comes through this file. proxy.js sends visitors
// here with their A/B version, so /for-msps is really /v/a/for-msps or /v/b/for-msps.

export const revalidate = 60;

export async function generateStaticParams() {
  const pages = await getPageList();
  return VARIANTS.flatMap((variant) =>
    pages.map(({ slug }) => ({ variant, slug: slug === 'home' ? [] : [slug] }))
  );
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const page = await getPage(slug.join('/') || 'home');
  if (!page) return {};

  const url = `/${slug.join('/')}`;
  return {
    title: page.seo.title,
    description: page.seo.description,
    // Both test versions share one address, so search engines see one page.
    alternates: { canonical: url },
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
      url,
      type: 'website',
      // Shown when someone shares the link. It has to be listed here, because setting
      // openGraph on a page replaces the image Next.js would otherwise add by itself.
      images: [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: 'Lowbeam: a timeline of one night where 2 of 14 alerts light up.',
        },
      ],
    },
  };
}

export default async function LandingPage({ params }) {
  const { variant, slug = [] } = await params;
  if (!isVariant(variant)) notFound();

  const path = slug.join('/');
  if (path === 'home') permanentRedirect('/');

  const found = await getPage(path || 'home');
  if (!found) {
    // No page here. It might be a short link or an old address.
    const redirect = await getRedirect(`/${path}`);
    if (redirect) permanentRedirect(redirect.destination);
    notFound();
  }

  const page = applyExperiment(found, variant);

  return (
    <main id="main">
      <Sections sections={page.sections} />
      <StructuredData page={page} path={`/${path}`} />
      {page.experiment?.enabled && <ExperimentView id={page.experiment.id} variant={variant} />}
    </main>
  );
}