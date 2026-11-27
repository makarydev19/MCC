import { metadataConfig } from '@/libs/metadata';
import { getProjects, isBuildPhase } from '@/libs/apis';
import type { Project } from '@/models/project';
import { MotionScope } from '@/animations/MotionScope';
import { ProjectsHero } from '@/sections/projects/ProjectsHero';
import { ProjectsExplorer } from '@/sections/projects/ProjectsExplorer';
import { PartnerCta } from '@/sections/shared/PartnerCta';

export const metadata = metadataConfig.projects;
export const revalidate = 60;

export default async function ProjectsPage() {
  let projects: Project[] | null = null;
  try {
    projects = await getProjects();
  } catch (error) {
    // Runtime: rethrow so ISR keeps serving the last good page (or error.tsx).
    // Build without network/env: render the fallback so the build still succeeds.
    if (!isBuildPhase()) throw error;
    console.warn('[projects] Sanity unavailable at build time; rendering fallback.');
  }

  return (
    <MotionScope>
      <ProjectsHero />
      {projects ? (
        <ProjectsExplorer projects={projects} />
      ) : (
        <section className="py-24 lg:py-36">
          <div className="container-x">
            <h2 className="display text-h3">Projects are being updated</h2>
            <p className="mt-4 max-w-xl text-fg-2">Please check back in a moment.</p>
          </div>
        </section>
      )}
      <PartnerCta />
    </MotionScope>
  );
}
