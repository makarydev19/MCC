import type { MetadataRoute } from 'next';
import { getProjectsSafe } from '@/libs/apis';

export const revalidate = 3600;

const BASE = 'https://mcc-egy.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getProjectsSafe()) ?? [];
  const staticPages = ['', '/about', '/services', '/projects', '/contact'].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
  }));
  // Fixed: the old sitemap used `project.slug` (an object) and produced /projects/[object Object].
  const projectPages = projects
    .filter((p) => !p.isHidden && p.slug?.current)
    .map((p) => ({ url: `${BASE}/projects/${p.slug.current}` }));
  return [...staticPages, ...projectPages];
}
