import { defineQuery } from 'next-sanity';

export const pageQuery = defineQuery(`*[_type == "landingPage" && slug.current == $slug][0]{
  _id, _type, title, slug, seo, experiment, sections
}`);

export const pageListQuery = defineQuery(`*[_type == "landingPage" && defined(slug.current)]{
  "slug": slug.current, _updatedAt
}`);

export const redirectQuery = defineQuery(
  `*[_type == "redirect" && source == $source][0]{ source, destination }`
);
