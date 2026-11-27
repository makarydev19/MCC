import { contactCopy } from '@/content/site';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ContactForm } from './ContactForm';
import { ContactInfo } from './ContactInfo';

/** Home contact section: heading, form, info. */
export function ContactBlock() {
  return (
    <section aria-labelledby="contact-title" className="py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Contact</SectionLabel>
            <h2 id="contact-title" data-split="" className="display mt-6 text-h2">
              How may we <span className="text-red">assist</span> you...
            </h2>
            <p data-fade="" className="mt-6 max-w-md text-lead text-fg-2">
              {contactCopy.homeSub}
            </p>
          </div>
          <div data-fade="" className="lg:col-span-7">
            <ContactForm title={contactCopy.formTitle} />
          </div>
        </div>
        <div className="mt-12">
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
