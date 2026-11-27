import Link from 'next/link';
import type { Project } from '@/models/project';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowUpRight } from '@/components/ui/icons';
import { coverUrl } from '@/libs/projects';

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const img = coverUrl(project);
  return (
    <Link href={`/projects/${project.slug.current}`} data-cursor="view" className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-bg-2">
        {img && (
          <SmartImage
            src={img}
            alt={project.projectName}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
            quality={70}
            className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover:scale-105"
          />
        )}
        <span className="label absolute top-3 left-3 bg-ink/75 px-2 py-1 text-paper">{project.location}</span>
        {project.stillInProgress && <span className="label absolute top-3 right-3 bg-red-brand px-2 py-1 text-white">In progress</span>}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <h3 className="display text-xl leading-tight transition-colors group-hover:text-red lg:text-2xl">{project.projectName}</h3>
          <p className="label mt-2 text-fg-2 capitalize">{project.projectSector}</p>
        </div>
        <ArrowUpRight className="mt-1 shrink-0 text-fg-2 transition-transform duration-500 group-hover:rotate-45 group-hover:text-red" />
      </div>
    </Link>
  );
}
