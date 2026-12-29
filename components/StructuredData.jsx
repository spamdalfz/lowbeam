import { site } from '@/lib/site';

// Describes the page to search engines and AI assistants in a format they can read.
export default function StructuredData({ page, path }) {
  const url = `${site.url}${path}`;
  const questions = page.sections.filter((section) => section._type === 'faq').flatMap((section) => section.items);

  const graph = [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: page.seo.title,
      description: page.seo.description,
      author: { '@type': 'Person', name: site.author },
    },
  ];

  if (questions.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: questions.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  // Escaping "<" stops text from Sanity from closing the script tag early.
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
