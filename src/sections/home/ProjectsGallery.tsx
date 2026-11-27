import Link from 'next/link';
import type { Project } from '@/models/project';
import { FeaturedProject } from '@/content/site';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { coverUrl } from '@/libs/projects';

type Item = { key: string; href: string; img: string; title?: string; meta?: string };

/**
 * Pinned horizontal gallery on desktop (recipes.ts [data-hscroll]); native scroll-snap
 * carousel below 1024px. Shows Sanity projects, or the featured photos if Sanity is down.
 */
export function ProjectsGallery({ projects }: { projects: Project[] | null }) {
  const items: Item[] =
    projects && projects.length
      ? projects
          .filter((p) => coverUrl(p))
          .slice(0, 8)
          .map((p) => ({
            key: p._id,
            href: `/projects/${p.slug.current}`,
            img: coverUrl(p)!,
            title: p.projectName,
            meta: [p.location, p.projectSector].filter(Boolean).join(' · '),
          }))
      : FeaturedProject.map((img, i) => ({ key: img, href: '/projects', img, title: undefined, meta: `Project ${String(i + 1).padStart(2, '0')}` }));

  return (
    <section data-hscroll="" aria-labelledby="gallery-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="flex min-h-[100svh] flex-col justify-center gap-10 py-20 lg:gap-14 lg:py-16">
        <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="label flex items-center gap-3 text-red-soft">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
              Selected work
            </p>
            <h2 id="gallery-title" data-split="" className="display mt-6 text-h2">
              Our <span className="text-red-soft">Projects</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div aria-hidden="true" className="hidden h-px w-48 bg-white/15 lg:block">
              <div data-hscroll-progress="" className="h-px origin-left scale-x-0 bg-red-soft" />
            </div>
            <Link href="/projects" className="link-line label inline-flex items-center gap-2">
              View all projects <ArrowRight />
            </Link>
          </div>
        </div>

        <div data-hscroll-viewport="" className="w-full">
          <ul data-hscroll-track="" className="flex w-max gap-4 px-4 md:px-8 lg:gap-6 lg:px-14">
            {items.map((it, i) => (
              <li key={it.key} className="w-[78vw] sm:w-[52vw] lg:w-[34vw] xl:w-[30vw]">
                <Link href={it.href} data-cursor="view" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                    <SmartImage
                      src={it.img}
                      alt={it.title ?? 'MCC project photo'}
                      fill
                      sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 34vw, (min-width: 640px) 52vw, 78vw"
                      quality={70}
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover:scale-105"
                    />
                    <span className="label absolute top-4 left-4 bg-ink/70 px-2 py-1 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      {it.title && <h3 className="display text-xl leading-tight lg:text-2xl">{it.title}</h3>}
                      {it.meta && <p className="label mt-2 text-mute capitalize">{it.meta}</p>}
                    </div>
                    <ArrowUpRight className="mt-1 shrink-0 text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-red-soft" />
                  </div>
                </Link>
              </li>
            ))}
            <li className="flex w-[78vw] sm:w-[52vw] lg:w-[26vw]">
              <Link
                href="/projects"
                className="group flex aspect-[4/5] w-full flex-col justify-between border border-white/15 p-6 transition-colors hover:bg-red-brand lg:p-8"
              >
                <span className="label text-mute group-hover:text-paper">All projects</span>
                <span className="display text-h3">
                  See everything we have built <ArrowRight className="mt-4 size-8" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
