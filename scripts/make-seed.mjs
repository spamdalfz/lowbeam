// Turns content/starter.js into the file format Sanity imports.
import { writeFileSync } from 'node:fs';
import { pages, redirects } from '../content/starter.js';

const docs = [...pages, ...redirects];
writeFileSync(
  new URL('../content/seed.ndjson', import.meta.url),
  docs.map((doc) => JSON.stringify(doc)).join('\n') + '\n'
);
console.log(`Wrote ${docs.length} documents to content/seed.ndjson`);
