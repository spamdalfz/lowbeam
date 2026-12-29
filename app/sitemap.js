import { getPageList } from '@/lib/content';
import { site } from '@/lib/site';

export const revalidate = 60;

export default async function sitemap() {
  const pages = await getPageList();
  return pages.map(({ slug, _updatedAt }) => ({
    url: slug === 'home' ? `${site.url}/` : `${site.url}/${slug}`,
    lastModified: _updatedAt,
  }));
}
