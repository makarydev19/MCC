import { metadataConfig } from '@/libs/metadata';
import { MotionScope } from '@/animations/MotionScope';
import { ServicesHero, ServicesOverview, ServicesDetails } from '@/sections/services/ServicesContent';
import { PartnerCta } from '@/sections/shared/PartnerCta';

export const metadata = metadataConfig.services;

export default function ServicesPage() {
  return (
    <MotionScope>
      <ServicesHero />
      <ServicesOverview />
      <ServicesDetails />
      <PartnerCta />
    </MotionScope>
  );
}
