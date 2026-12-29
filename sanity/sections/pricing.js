import { defineArrayMember, defineField, defineType } from 'sanity';

export const pricing = defineType({
    name: 'pricing',
    title: 'Pricing',
    type: 'object',
    fields: [
        defineField({ name: 'heading', type: 'string', validation: (rule) => rule.required() }),
        defineField({
            name: 'plans',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'plan',
                    type: 'object',
                    fields: [
                        defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
                        defineField({
                            name: 'price',
                            type: 'string',
                            description: 'Include the period, like “$49 a month”.',
                            validation: (rule) => rule.required(),
                        }),
                        defineField({ name: 'summary', title: 'Who it’s for', type: 'string' }),
                        defineField({
                            name: 'includes',
                            title: 'What’s included',
                            type: 'array',
                            of: [{ type: 'string' }],
                        }),
                        defineField({ name: 'button', type: 'cta', validation: (rule) => rule.required() }),
                    ],
                }),
            ],
            validation: (rule) => rule.required().min(2).max(3),
        }),
    ],
    preview: {
        select: { title: 'heading' },
        prepare: ({ title }) => ({ title, subtitle: 'Pricing' }),
    },
});