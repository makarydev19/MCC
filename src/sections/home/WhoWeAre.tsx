import { whoWeAre } from '@/content/site';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealImage } from '@/components/ui/RevealImage';
import { LinkButton } from '@/components/ui/LinkButton';

export function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="relative py-24 lg:py-40">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <SectionLabel>{whoWeAre.label}</SectionLabel>
        <h2 id="who-title" data-scrub-words="" className="display mt-8 max-w-[22ch] text-statement">
          {whoWeAre.statement}
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-24">
            {whoWeAre.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} data-fade="" className="text-lead text-fg-2">
                {p}
              </p>
            ))}
            <div data-fade="" className="mt-4">
              <LinkButton href="/about" variant="ghost">
                More about MCC
              </LinkButton>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6 lg:col-start-7">
            <RevealImage
              src={whoWeAre.images[0].src}
              alt={whoWeAre.images[0].alt}
              sizes="(min-width: 1024px) 24vw, 46vw"
              className="aspect-[3/4]"
              parallax={6}
            />
            <RevealImage
              src={whoWeAre.images[1].src}
              alt={whoWeAre.images[1].alt}
              sizes="(min-width: 1024px) 24vw, 46vw"
              className="mt-16 aspect-[3/4] lg:mt-32"
              parallax={10}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
