import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject } from '@/libs/apis';
import { generateProjectMetadata, BASE_URL } from '@/libs/metadata';
import { coverUrl, formatEndDate } from '@/libs/projects';
import { MotionScope } from '@/animations/MotionScope';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArrowLeft } from '@/components/ui/icons';
import { ProjectGallery } from '@/sections/project/ProjectGallery';
import { PartnerCta } from '@/sections/shared/PartnerCta';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

// No pages at build time (Sanity may be unreachable there); each project is rendered on
// first request and then cached/revalidated like the other pages (on-demand ISR).
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return generateProjectMetadata(slug);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug); // throws on Sanity failure -> error.tsx / stale ISR page
  if (!project) notFound();

  const cover = coverUrl(project);
  const images = (project.images ?? []).map((i) => i?.url).filter((u): u is string => Boolean(u));
  const meta = [
    { label: 'Location', value: project.location },
    { label: 'Sector', value: project.projectSector },
    { label: project.stillInProgress || !project.endDate ? 'Status' : 'End Date', value: formatEndDate(project.endDate, project.stillInProgress) },
    { label: 'Client', value: project.client },
  ].filter((m) => m.value);

  const works = [
    { title: 'Construction Works', body: project.constructionWorks },
    { title: 'Finishing Works', body: project.finishingWorks },
    { title: 'Complementary Works', body: project.complementaryWorks },
    { title: 'Restaurant Finishing Works', body: project.restaurantFinishingWorks },
  ].filter((w) => w.body);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.projectName,
    url: `${BASE_URL}/projects/${project.slug.current}`,
    ...(cover ? { image: cover.startsWith('/') ? `${BASE_URL}${encodeURI(cover)}` : cover } : {}),
    ...(project.location ? { locationCreated: { '@type': 'Place', name: project.location } } : {}),
    creator: { '@type': 'Organization', name: 'Modern Construction Company', url: BASE_URL },
  };

  return (
    <MotionScope>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0 -z-10">
          {cover && (
            <div data-parallax="8" className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
              <SmartImage src={cover} alt={`${project.projectName} cover`} fill priority sizes="100vw" quality={70} className="object-cover" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        </div>
        <div className="container-x flex min-h-[85svh] flex-col justify-end pt-[calc(var(--header-h)+48px)] pb-10 lg:pb-14">
          <Link href="/projects" data-intro="" className="label inline-flex w-fit items-center gap-2 text-paper/80 hover:text-paper">
            <ArrowLeft /> All projects
          </Link>
          <h1 data-split="intro" className="display mt-6 max-w-6xl text-hero">
            {project.projectName}
          </h1>
          <dl data-intro="" className="mt-10 grid grid-cols-2 gap-px border-t border-white/15 pt-6 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="py-2 pr-4">
                <dt className="label text-mute">{m.label}</dt>
                <dd className="mt-2 text-lg capitalize">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {(project.contentDetails?.length || works.length) ? (
        <section aria-labelledby="details-title" className="py-20 lg:py-32">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionLabel>Project Details</SectionLabel>
              <h2 id="details-title" className="sr-only">
                Project Details
              </h2>
            </div>
            <div className="flex flex-col gap-14 lg:col-span-8">
              {project.contentDetails?.map((item, i) => (
                <div key={i} className="flex flex-col gap-5">
                  {item.content && (
                    <h3 data-split="" className="display text-h3">
                      {item.content}
                    </h3>
                  )}
                  {item.details && (
                    <p data-fade="" className="text-lead text-fg-2">
                      {item.details}
                    </p>
                  )}
                </div>
              ))}
              {works.map((w) => (
                <div key={w.title} className="flex flex-col gap-5 border-t border-line pt-10">
                  <h3 data-split="" className="display text-h3">
                    {w.title}
                  </h3>
                  <p data-fade="" className="text-lead whitespace-pre-line text-fg-2">
                    {w.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {images.length > 0 && (
        <section aria-labelledby="gallery-title" className="pb-24 lg:pb-36">
          <div className="container-x">
            <h2 id="gallery-title" data-split="" className="display mb-10 text-h2">
              Gallery
            </h2>
            <ProjectGallery images={images} name={project.projectName} />
          </div>
        </section>
      )}
      <PartnerCta />
    </MotionScope>
  );
}
