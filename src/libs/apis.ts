import type { Project } from '@/models/project';
import { getSanityClient } from './sanity';
import * as queries from './sanityQueries';
import { mockProjects } from './sanityMock';

/**
 * Server-side Sanity reads. Pages revalidate every 60s (ISR), so content edited in the
 * Studio shows up within a minute without a redeploy.
 *
 * Failure semantics:
 *  - getProjects / getProject THROW when Sanity is unreachable or not configured, so the
 *    caller decides: at runtime ISR keeps serving the last good page; at build time pages
 *    catch it and render a graceful fallback (see isBuildPhase).
 *  - getProjectsSafe never throws (null on failure) for non-critical sections.
 *
 * MCC_SANITY_MOCK=1 serves local fixtures. Local QA only, never set it in a deployment.
 */
const REVALIDATE = 60;
const TIMEOUT_MS = 10_000;

const mockEnabled = () => process.env.MCC_SANITY_MOCK === '1';

export const isBuildPhase = () => process.env.NEXT_PHASE === 'phase-production-build';

function client() {
  const c = getSanityClient();
  if (!c) {
    throw new Error(
      'Sanity is not configured: set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_PROJECT_DATASET.'
    );
  }
  return c;
}

export async function getProjects(): Promise<Project[]> {
  if (mockEnabled()) return mockProjects;
  const result = await client().fetch<Project[]>(
    queries.getProjectsQuery,
    {},
    { next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(TIMEOUT_MS) }
  );
  return result ?? [];
}

export async function getProject(slug: string): Promise<Project | null> {
  if (mockEnabled()) return mockProjects.find((p) => p.slug.current === slug) ?? null;
  const result = await client().fetch<Project | null>(
    queries.getProject,
    { slug },
    { next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(TIMEOUT_MS) }
  );
  return result ?? null;
}

export async function getProjectsSafe(): Promise<Project[] | null> {
  try {
    return await getProjects();
  } catch (error) {
    console.warn('[sanity] projects unavailable:', (error as Error).message);
    return null;
  }
}
