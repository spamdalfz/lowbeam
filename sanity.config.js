import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { apiVersion, dataset, projectId } from './lib/sanity';
import { schemaTypes } from './sanity/schema';

export default defineConfig({
  name: 'lowbeam',
  title: 'Lowbeam',
  basePath: '/studio',
  projectId: projectId || 'not-set',
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            S.documentTypeListItem('landingPage').title('Landing pages'),
            S.documentTypeListItem('redirect').title('Redirects and short links'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: { types: schemaTypes },
});
