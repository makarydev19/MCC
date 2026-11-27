import { partnerCta } from '@/content/site';
import { RevealImage } from '@/components/ui/RevealImage';
import { LinkButton } from '@/components/ui/LinkButton';

export function PartnerCta() {
  return (
    <section aria-labelledby="partner-title" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="absolute inset-0 opacity-45">
        <RevealImage src={partnerCta.image} alt="" sizes="100vw" className="h-full w-full" parallax={10} noReveal />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="container-x relative flex min-h-[70svh] flex-col justify-end py-20 lg:min-h-[80svh] lg:py-28">
        <h2 id="partner-title" data-split="" className="display max-w-5xl text-h2">
          Partner with us for <span className="text-red-soft">success</span>
        </h2>
        <p data-fade="" className="mt-6 max-w-2xl text-lead text-paper/80">
          {partnerCta.body}
        </p>
        <div data-fade="" className="mt-10">
          <LinkButton href="/contact">Contact Us</LinkButton>
        </div>
      </div>
    </section>
  );
}
