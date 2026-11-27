import type { Project } from '@/models/project';

/**
 * Ordering from the original Projects page: hidden projects removed, then the first
 * 6 projects with unique locations, then everything else (keeps the grid varied).
 */
export function orderProjects(projects: Project[]): Project[] {
  const visible = projects.filter((p) => !p.isHidden);
  const first: Project[] = [];
  const seen = new Set<string>();
  for (const p of visible) {
    const loc = (p.location ?? '').toLowerCase();
    if (!seen.has(loc)) {
      first.push(p);
      seen.add(loc);
    }
    if (first.length === 6) break;
  }
  return [...first, ...visible.filter((p) => !first.includes(p))];
}

export function coverUrl(p: Pick<Project, 'coverImage' | 'images'>): string | null {
  return p.coverImage?.url || p.images?.find((i) => i?.url)?.url || null;
}

export function formatEndDate(endDate: string | null | undefined, stillInProgress?: boolean): string {
  if (stillInProgress || !endDate) return 'Still In Progress';
  const d = new Date(endDate);
  if (Number.isNaN(d.getTime())) return endDate;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
}
