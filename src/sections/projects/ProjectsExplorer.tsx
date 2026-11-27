'use client';

import { useMemo, useRef, useState } from 'react';
import type { Project } from '@/models/project';
import { orderProjects } from '@/libs/projects';
import { projectLocations, projectSectors, projectsPage } from '@/content/site';
import { ProjectCard } from './ProjectCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArrowLeft, ArrowRight, Chevron, Search } from '@/components/ui/icons';
import { gsap, ScrollTrigger, useGSAP, MQ } from '@/animations/gsap';
import { scrollToElement } from '@/animations/SmoothScroll';
import { cn } from '@/libs/utils';

const PER_PAGE = 6;
const eq = (a?: string, b?: string) => (a ?? '').toLowerCase() === (b ?? '').toLowerCase();

/**
 * Filters, search and pagination. Same rules as the original page: sector + location
 * filters (case-insensitive exact match), unique-location-first ordering, 6 per page,
 * page resets to 1 when filters change, scroll to the grid top on page change.
 */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [sector, setSector] = useState('All');
  const [location, setLocation] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const locations = useMemo(() => {
    const extra = projects
      .filter((p) => !p.isHidden && p.location)
      .map((p) => p.location)
      .filter((l) => !projectLocations.some((o) => eq(o, l)));
    return [...projectLocations, ...Array.from(new Set(extra))];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderProjects(
      projects.filter(
        (p) =>
          (sector === 'All' || eq(p.projectSector, sector)) &&
          (location === 'All' || eq(p.location, location)) &&
          (!q || p.projectName?.toLowerCase().includes(q) || p.client?.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q))
      )
    );
  }, [projects, sector, location, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const active = sector !== 'All' || location !== 'All' || query !== '';

  const update = (fn: () => void) => {
    fn();
    setPage(1);
  };
  const reset = () => update(() => { setSector('All'); setLocation('All'); setQuery(''); });
  const goTo = (p: number) => {
    setPage(p);
    if (gridRef.current) scrollToElement(gridRef.current, -120);
  };

  // Reveal the visible cards whenever the result set changes (transform/opacity only).
  const key = `${sector}|${location}|${query}|${current}`;
  useGSAP(
    () => {
      if (window.matchMedia(MQ.reduce).matches) return;
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]', gridRef.current);
      if (!cards.length) return;
      gsap.set(cards, { opacity: 0, y: 40 });
      const triggers = ScrollTrigger.batch(cards, {
        start: 'clamp(top 95%)',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      });
      // Failsafe: never leave a card hidden.
      const t = window.setTimeout(() => gsap.to(cards.filter((c) => Number(gsap.getProperty(c, 'opacity')) < 1 && c.getBoundingClientRect().top < window.innerHeight), { opacity: 1, y: 0, duration: 0.4 }), 2500);
      return () => {
        window.clearTimeout(t);
        triggers.forEach((st) => st.kill());
      };
    },
    { dependencies: [key], scope: gridRef, revertOnUpdate: true }
  );

  return (
    <section aria-labelledby="explorer-title" className="py-20 lg:py-32">
      <div className="container-x">
        <SectionLabel>Portfolio</SectionLabel>
        <h2 id="explorer-title" data-split="" className="display mt-6 max-w-5xl text-h2">
          What we have <span className="text-red">accomplished...</span>
        </h2>
        <p data-fade="" className="mt-6 max-w-xl text-lead text-fg-2">
          {projectsPage.sub}
        </p>

        {/* Filters */}
        <div className="mt-12 border-y border-line py-6 lg:mt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <fieldset>
              <legend className="label mb-3 text-fg-2">Project Sector</legend>
              <div className="flex flex-wrap gap-2">
                {projectSectors.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={sector === s}
                    onClick={() => update(() => setSector(s))}
                    className={cn(
                      'min-h-10 rounded-full border px-4 text-sm font-medium transition-colors',
                      sector === s ? 'border-fg bg-fg text-bg' : 'border-line hover:border-fg'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2 lg:w-[34rem]">
              <div>
                <label htmlFor="pf-location" className="label mb-3 block text-fg-2">
                  Location
                </label>
                <div className="relative">
                  <select
                    id="pf-location"
                    value={location}
                    onChange={(e) => update(() => setLocation(e.target.value))}
                    className="h-11 w-full appearance-none rounded-full border border-line bg-bg pr-10 pl-4 text-sm focus:border-fg focus:outline-none"
                  >
                    {locations.map((l) => (
                      <option key={l} value={l}>
                        {l === 'All' ? 'All locations' : l}
                      </option>
                    ))}
                  </select>
                  <Chevron className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-fg-2" />
                </div>
              </div>
              <div>
                <label htmlFor="pf-search" className="label mb-3 block text-fg-2">
                  Search
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-fg-2" />
                  <input
                    id="pf-search"
                    type="search"
                    value={query}
                    onChange={(e) => update(() => setQuery(e.target.value))}
                    placeholder="Project, client or city"
                    className="h-11 w-full rounded-full border border-line bg-bg pr-4 pl-11 text-sm placeholder:text-fg-2/70 focus:border-fg focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm text-fg-2">
            <p aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            </p>
            {active && (
              <button type="button" onClick={reset} className="link-line font-medium text-fg">
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="mt-12 scroll-mt-28">
          {shown.length ? (
            <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p, i) => (
                <li key={p._id} data-card="">
                  <ProjectCard project={p} priority={current === 1 && i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-6 border border-line p-8 lg:p-12">
              <p className="display text-h3">No projects match these filters</p>
              <p className="text-fg-2">Try another sector or location, or clear the filters to see every project.</p>
              <button type="button" onClick={reset} className="btn btn-red">
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Projects pages" className="mt-16 flex items-center justify-center gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={current === 1}
              onClick={() => goTo(current - 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line"
            >
              <ArrowLeft />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`Page ${n}`}
                aria-current={n === current ? 'page' : undefined}
                onClick={() => goTo(n)}
                className={cn(
                  'inline-flex size-11 items-center justify-center rounded-full text-sm font-semibold tabular-nums transition-colors',
                  n === current ? 'bg-red-brand text-white' : 'border border-line hover:border-fg'
                )}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={current === totalPages}
              onClick={() => goTo(current + 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line transition-colors hover:border-fg disabled:opacity-30 disabled:hover:border-line"
            >
              <ArrowRight />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
