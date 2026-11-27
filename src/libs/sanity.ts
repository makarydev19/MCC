import { createClient, type SanityClient } from 'next-sanity';

/**
 * Sanity client, created lazily so a missing NEXT_PUBLIC_SANITY_PROJECT_ID never crashes
 * a build or a page (createClient throws on an empty projectId). Server-only usage:
 * SANITY_STUDIO_TOKEN is not NEXT_PUBLIC and must never reach the browser.
 */
let client: SanityClient | null | undefined;

export function getSanityClient(): SanityClient | null {
  if (client !== undefined) return client;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_PROJECT_DATASET;
  if (!projectId || !dataset) {
    client = null;
    return client;
  }
  client = createClient({
    projectId,
    dataset,
    useCdn: process.env.NODE_ENV === 'production',
    token: process.env.SANITY_STUDIO_TOKEN,
    apiVersion: '2021-10-21',
  });
  return client;
}

export default getSanityClient;
