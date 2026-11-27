import { metadataConfig } from '@/libs/metadata';
import { getProjectsSafe } from '@/libs/apis';
import { orderProjects } from '@/libs/projects';
import { MotionScope } from '@/animations/MotionScope';
import { Hero } from '@/sections/home/Hero';
import { WhoWeAre } from '@/sections/home/WhoWeAre';
import { ServicesIndex } from '@/sections/home/ServicesIndex';
import { ProjectsGallery } from '@/sections/home/ProjectsGallery';
import { Chairman } from '@/sections/home/Chairman';
import { StatsBand } from '@/sections/shared/StatsBand';
import { ClientsMarquee } from '@/sections/shared/ClientsMarquee';
import { ContactBlock } from '@/sections/shared/ContactBlock';

export const metadata = metadataConfig.home;
export const revalidate = 60;

export default async function Home() {
  const projects = await getProjectsSafe();
  return (
    <MotionScope>
      <Hero />
      <WhoWeAre />
      <StatsBand />
      <ServicesIndex />
      <ProjectsGallery projects={projects ? orderProjects(projects) : null} />
      <Chairman />
      <ClientsMarquee />
      <ContactBlock />
    </MotionScope>
  );
}
