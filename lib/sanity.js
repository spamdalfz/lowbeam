import { createClient } from 'next-sanity';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2026-12-01';

// No project ID yet? Then there is no client, and the site uses content/starter.js.
export const client = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;
