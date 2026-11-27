import { FeaturedProject, projectsPage } from '@/content/site';
import { SmartImage } from '@/components/ui/SmartImage';

/** Ink hero: title + a slow drifting strip of the featured project photos. */
export function ProjectsHero() {
  const strip = (dup?: boolean) =>
    FeaturedProject.map((src, i) => (
      <li key={`${dup ? 'd' : 'o'}-${i}`} data-dup={dup ? '' : undefined} aria-hidden={dup ? true : undefined} className="relative h-[38svh] w-[62vw] shrink-0 overflow-hidden sm:w-[38vw] lg:h-[44svh] lg:w-[24vw]">
        <SmartImage src={src} alt={dup ? '' : 'MCC project photo'} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 38vw, 62vw" quality={70} priority={!dup && i < 3} className="object-cover" />
      </li>
    ));
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x pt-[calc(var(--header-h)+64px)] pb-12 lg:pt-[calc(var(--header-h)+96px)] lg:pb-16">
        <p data-intro="" className="label flex items-center gap-3 text-red-soft">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
          Selected work
        </p>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-split="intro" className="display text-hero">
            Our <span className="text-red-soft">Projects</span>
          </h1>
          <p data-intro="" className="max-w-md text-lead text-paper/75">
            {projectsPage.sub}
          </p>
        </div>
      </div>
      <div data-intro="" className="marquee pb-12 lg:pb-16">
        <ul className="marquee-track flex w-max gap-3 lg:gap-4" style={{ ['--marquee-duration' as string]: '90s' }}>
          {strip()}
          {strip(true)}
        </ul>
      </div>
    </section>
  );
}
