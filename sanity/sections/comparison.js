import { defineArrayMember, defineField, defineType } from 'sanity';

export const comparison = defineType({
  name: 'comparison',
  title: 'Comparison table',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'columnA',
      title: 'Name of the other option',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'columnB',
      title: 'Name of our option',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rows',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'row',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Situation', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'a', title: 'The other option', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'b', title: 'Our option', type: 'string', validation: (rule) => rule.required() }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(2),
    }),
  ],
  preview: {
    select: { title: 'heading' },
    prepare: ({ title }) => ({ title, subtitle: 'Comparison table' }),
  },
});
