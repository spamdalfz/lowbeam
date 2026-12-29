import { defineArrayMember, defineField, defineType } from 'sanity';
import { buttonsField } from '../button';

export const hero = defineType({
  name: 'hero',
  title: 'Opening',
  type: 'object',
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      validation: (rule) => [
        rule.required(),
        rule.max(60).warning('Headlines over 60 characters get hard to read on a phone.'),
      ],
    }),
    defineField({
      name: 'intro',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(220),
    }),
    buttonsField,
    defineField({
      name: 'nightTitle',
      title: 'Title above the example night',
      type: 'string',
    }),
    defineField({
      name: 'alerts',
      title: 'Alerts in the example night',
      type: 'array',
      description: 'In order, from 6 pm to 8 am. Leave this empty to hide the example night.',
      of: [
        defineArrayMember({
          name: 'alert',
          type: 'object',
          fields: [
            defineField({
              name: 'time',
              type: 'string',
              description: '24-hour time, like 01:12',
              validation: (rule) =>
                rule.required().custom((time) => {
                  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time ?? '')) return 'Use 24-hour time, like 01:12.';
                  const hour = Number(time.slice(0, 2));
                  return hour >= 18 || hour < 8 || 'The night runs from 18:00 to 07:59.';
                }),
            }),
            defineField({
              name: 'label',
              type: 'string',
              validation: (rule) => rule.required().max(40),
            }),
            defineField({
              name: 'wakes',
              title: 'Rings the on-call phone',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: 'label', time: 'time', wakes: 'wakes' },
            prepare: ({ title, time, wakes }) => ({
              title,
              subtitle: `${time}, ${wakes ? 'rings the phone' : 'held until morning'}`,
            }),
          },
        }),
      ],
      validation: (rule) => rule.max(16),
    }),
  ],
  preview: {
    select: { title: 'headline' },
    prepare: ({ title }) => ({ title, subtitle: 'Opening' }),
  },
});
