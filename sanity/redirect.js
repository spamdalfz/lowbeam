import { defineField, defineType } from 'sanity';
import { apiVersion } from '../lib/sanity';

const pathOnly = (value = '') => value.split(/[?#]/)[0];

export const redirect = defineType({
  name: 'redirect',
  title: 'Redirect or short link',
  type: 'document',
  fields: [
    defineField({
      name: 'source',
      title: 'From',
      type: 'string',
      description: 'The short or old address, like /msp',
      validation: (rule) =>
        rule.required().custom(async (source, context) => {
          if (!source) return true;
          if (!/^\/[a-z0-9]+([/-][a-z0-9]+)*$/.test(source)) {
            return 'Start with / and use lowercase letters, numbers, hyphens and slashes.';
          }
          const id = context.document._id.replace(/^drafts\./, '');
          const client = context.getClient({ apiVersion });
          const clash = await client.fetch(
            `count(*[_type == "redirect" && source == $source && !(_id in [$id, "drafts." + $id])]) > 0
              || count(*[_type == "landingPage" && slug.current == $slug]) > 0`,
            { source, id, slug: source.slice(1) }
          );
          return clash ? 'A page or another redirect already uses this address.' : true;
        }),
    }),
    defineField({
      name: 'destination',
      title: 'To',
      type: 'string',
      description:
        'A page on this site. For print or email links, add UTM tags so the visits show up in GA4, like /for-msps?utm_source=flyer',
      validation: (rule) =>
        rule.required().custom(async (destination, context) => {
          if (!destination) return true;
          if (!/^\/(?![/\\])\S*$/.test(destination)) return 'Start with one / and don’t use spaces.';
          const path = pathOnly(destination);
          if (path === context.document.source) return 'This would send visitors in a circle.';

          // Pointing at another redirect adds a second hop, which slows the visit
          // down and gives search engines more to follow. Ask for the final page.
          const client = context.getClient({ apiVersion });
          const next = await client.fetch(
            '*[_type == "redirect" && source == $path && !(_id in path("drafts.**"))][0].destination',
            { path }
          );
          return next ? `That address already redirects. Point straight to ${pathOnly(next)} instead.` : true;
        }),
    }),
    defineField({
      name: 'note',
      type: 'string',
      description: 'Where this link is used, so someone later knows if it’s safe to delete.',
    }),
  ],
  preview: { select: { title: 'source', subtitle: 'destination' } },
});
