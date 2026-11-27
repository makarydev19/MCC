import { metadataConfig } from '@/libs/metadata';
import { about } from '@/content/site';
import { MotionScope } from '@/animations/MotionScope';
import { PageHero } from '@/sections/shared/PageHero';
import { AboutChairman, AboutVision, AboutMission } from '@/sections/about/AboutContent';
import { StatsBand } from '@/sections/shared/StatsBand';
import { ClientsMarquee } from '@/sections/shared/ClientsMarquee';
import { PartnerCta } from '@/sections/shared/PartnerCta';

export const metadata = metadataConfig.about;

export default function AboutPage() {
  return (
    <MotionScope>
      <PageHero
        label="About Us"
        image={about.heroImage}
        imageAlt="MCC residential project"
        title={
          <>
            We specialize in turning your <span className="text-red-soft">vision</span> into reality...
          </>
        }
      />
      <AboutChairman />
      <StatsBand />
      <AboutVision />
      <AboutMission />
      <ClientsMarquee />
      <PartnerCta />
    </MotionScope>
  );
}
