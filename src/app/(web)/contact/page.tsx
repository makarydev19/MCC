import { metadataConfig } from '@/libs/metadata';
import { company, contactCopy } from '@/content/site';
import { MotionScope } from '@/animations/MotionScope';
import { PageHero } from '@/sections/shared/PageHero';
import { ContactForm } from '@/sections/shared/ContactForm';
import { ContactInfo } from '@/sections/shared/ContactInfo';
import { SectionLabel } from '@/components/ui/SectionLabel';

export const metadata = metadataConfig.contact;

export default function ContactPage() {
  return (
    <MotionScope>
      <PageHero
        label={contactCopy.pageTitle}
        image={contactCopy.pageImage}
        imageAlt="MCC villas at Porto October"
        title={
          <>
            Contact <span className="text-red-soft">Us</span>
          </>
        }
      >
        <p data-intro="" className="mt-6 max-w-2xl text-lead text-paper/80">
          {contactCopy.pageSub}
        </p>
      </PageHero>

      <section aria-label="Contact details" className="py-20 lg:py-28">
        <div className="container-x">
          <ContactInfo />
          <div data-fade="" className="mt-4 aspect-[4/5] w-full overflow-hidden border border-line sm:aspect-[16/9] lg:aspect-[21/9]">
            <iframe
              className="h-full w-full grayscale-[0.6] transition-[filter] duration-700 hover:grayscale-0"
              src={company.mapEmbedUrl}
              title="MCC office location on Google Maps"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="form-title" className="pb-24 lg:pb-36">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Write to us</SectionLabel>
            <h2 id="form-title" data-split="" className="display mt-6 text-h2">
              How may we <span className="text-red">assist</span> you...
            </h2>
            <p data-fade="" className="mt-6 text-lead text-fg-2">
              {contactCopy.homeSub}
            </p>
          </div>
          <div data-fade="" className="lg:col-span-8">
            <ContactForm title={contactCopy.formTitle} />
          </div>
        </div>
      </section>
    </MotionScope>
  );
}
