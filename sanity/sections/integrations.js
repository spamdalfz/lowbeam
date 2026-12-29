import { defineArrayMember, defineField, defineType } from 'sanity';

export const integrations = defineType({
  name: 'integrations',
  title: 'Integrations',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'items',
      title: 'Integrations',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'integration',
          type: 'object',
          fields: [
            defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'use', title: 'What it does with Lowbeam', type: 'text', rows: 3, validation: (rule) => rule.required() }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(2).max(8),
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title, subtitle: 'Integrations' }),
  },
});
