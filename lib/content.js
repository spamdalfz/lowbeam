import 'server-only';
import { client } from './sanity';
import { pageQuery, pageListQuery, redirectQuery } from './queries';
import { pages, redirects } from '../content/starter';

// Published edits reach the live site after about a minute, with no deploy.
const options = { next: { revalidate: 60 } };

export async function getPage(slug) {
  if (!client) return pages.find((page) => page.slug.current === slug) ?? null;
  return client.fetch(pageQuery, { slug }, options);
}

export async function getPageList() {
  if (!client) return pages.map((page) => ({ slug: page.slug.current }));
  return client.fetch(pageListQuery, {}, options);
}

export async function getRedirect(source) {
  if (!client) return redirects.find((redirect) => redirect.source === source) ?? null;
  return client.fetch(redirectQuery, { source }, options);
}
