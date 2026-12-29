import { defineField, defineType } from 'sanity';

export const cta = defineType({
  name: 'cta',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      description: 'Say what happens when it’s clicked, like “Book a demo”.',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'intent',
      title: 'What it starts',
      type: 'string',
      description: 'This sets where the button goes and how its clicks are tracked.',
      options: {
        list: [
          { title: 'Free trial', value: 'trial' },
          { title: 'Demo', value: 'demo' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'intent' } },
});

export const buttonsField = defineField({
  name: 'buttons',
  type: 'array',
  description: 'The first button is the main one. Two at most.',
  of: [{ type: 'cta' }],
  validation: (rule) => rule.required().min(1).max(2),
});
