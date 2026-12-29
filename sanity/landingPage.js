import { defineArrayMember, defineField, defineType } from 'sanity';

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'test', title: 'A/B test' },
    { name: 'seo', title: 'Search' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      type: 'string',
      group: 'content',
      description: 'Only used here in the Studio.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Address',
      type: 'slug',
      group: 'content',
      description: 'The part after the domain. The page named “home” is the home page.',
      options: { source: 'title' },
      validation: (rule) =>
        rule.required().custom((slug) => {
          if (!slug?.current) return true;
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)) {
            return 'Use lowercase letters, numbers and hyphens.';
          }
          return !['start', 'studio', 'api', 'v'].includes(slug.current) || 'The site already uses this address.';
        }),
    }),
    defineField({
      name: 'sections',
      type: 'array',
      group: 'content',
      description: 'Add, remove and drag to reorder. Start with an Opening section.',
      of: [
        defineArrayMember({ type: 'hero' }),
        defineArrayMember({ type: 'steps' }),
        defineArrayMember({ type: 'features' }),
        defineArrayMember({ type: 'comparison' }),
        defineArrayMember({ type: 'faq' }),
        defineArrayMember({ type: 'integrations' }),
        defineArrayMember({ type: 'pricing' }),
        defineArrayMember({ type: 'ctaBand' }),
      ],
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .custom((sections) => {
            if (!sections?.length) return true;
            const openings = sections.filter((section) => section._type === 'hero').length;
            if (sections[0]._type !== 'hero' || openings !== 1) {
              return 'Use one Opening section, and put it first. It holds the page’s main heading.';
            }
            return true;
          }),
    }),
    defineField({
      name: 'experiment',
      title: 'Headline test',
      type: 'object',
      group: 'test',
      description:
        'Half of visitors see the headline on the page. The other half see version B. Everything else stays the same.',
      fields: [
        defineField({ name: 'enabled', title: 'Test is running', type: 'boolean', initialValue: false }),
        defineField({
          name: 'id',
          title: 'Test ID',
          type: 'string',
          description: 'Shows up in GA4. Use a new one for every test, like home-headline-02.',
          hidden: ({ parent }) => !parent?.enabled,
          validation: (rule) =>
            rule.custom((id, { parent }) => !parent?.enabled || Boolean(id) || 'A running test needs an ID.'),
        }),
        defineField({
          name: 'hypothesis',
          title: 'What you expect to happen, and why',
          type: 'text',
          rows: 3,
          description: 'Write this before the test starts. Visitors never see it.',
          hidden: ({ parent }) => !parent?.enabled,
          validation: (rule) =>
            rule.custom(
              (text, { parent }) =>
                !parent?.enabled || Boolean(text) || 'Write down what you expect before starting the test.'
            ),
        }),
        defineField({
          name: 'headlineB',
          title: 'Version B headline',
          type: 'string',
          hidden: ({ parent }) => !parent?.enabled,
          validation: (rule) =>
            rule.custom(
              (text, { parent }) => !parent?.enabled || Boolean(text) || 'A running test needs a second headline.'
            ),
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Search result',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({
          name: 'title',
          title: 'Page title',
          type: 'string',
          validation: (rule) => [
            rule.required(),
            rule.max(60).warning('Google usually cuts off titles after about 60 characters.'),
          ],
        }),
        defineField({
          name: 'description',
          type: 'text',
          rows: 3,
          validation: (rule) => [
            rule.required(),
            rule.max(160).warning('Google usually cuts off descriptions after about 160 characters.'),
          ],
        }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current', testing: 'experiment.enabled' },
    prepare: ({ title, slug, testing }) => ({
      title,
      subtitle: `/${slug === 'home' ? '' : (slug ?? '')}${testing ? ' (A/B test running)' : ''}`,
    }),
  },
});
