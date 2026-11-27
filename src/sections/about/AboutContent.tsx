import Image from 'next/image';
import { about } from '@/content/site';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealImage } from '@/components/ui/RevealImage';

export function AboutChairman() {
  const c = about.chairman;
  return (
    <section aria-labelledby="about-chairman" className="relative py-24 lg:py-40">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <SectionLabel>{c.label}</SectionLabel>
          <h2 id="about-chairman" data-split="" className="display mt-6 text-h2">
            Key to our <span className="text-red">success,</span>
          </h2>
          <p data-fade="" className="mt-8 max-w-2xl text-lead text-fg-2">
            {c.body}
          </p>
        </div>
        <figure className="lg:col-span-4 lg:col-start-9">
          <div data-reveal-img="" className="relative aspect-[619/1101] max-h-[640px] w-full overflow-hidden bg-[#f3f1ed]">
            <div data-reveal-inner="" className="absolute inset-0">
              <Image src={c.portrait} alt={`Eng. ${c.name}`} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-top" />
            </div>
          </div>
          <figcaption data-fade="" className="mt-5 border-t border-line pt-5">
            <span className="label block text-red">{c.role}</span>
            <span className="display mt-2 block text-2xl">{c.name}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function AboutVision() {
  return (
    <section aria-labelledby="about-vision" className="bg-ink py-24 text-paper lg:py-40">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p data-fade="" className="label flex items-center gap-3 text-red-soft">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
            {about.vision.label}
          </p>
          <h2 id="about-vision" data-scrub-words="" className="display mt-8 text-statement lg:text-[clamp(2.5rem,1rem+5vw,6.5rem)]">
            To be “the” contractor of your choice.
          </h2>
        </div>
        <RevealImage src={about.vision.image} alt="MCC project site" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] lg:col-span-5" parallax={8} />
      </div>
    </section>
  );
}

export function AboutMission() {
  const m = about.mission;
  return (
    <section aria-labelledby="about-mission" className="py-24 lg:py-40">
      <div className="container-x grid items-end gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <SectionLabel>{m.label}</SectionLabel>
          <h2 id="about-mission" data-split="" className="display mt-6 text-h2">
            To achieve customer <span className="text-red">satisfaction,</span>
          </h2>
          <p data-fade="" className="mt-8 max-w-xl text-lead text-fg-2">
            {m.body}
          </p>
        </div>
        <RevealImage src={m.image} alt="MCC team on site" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[3/4] lg:col-span-5 lg:col-start-8" parallax={8} />
      </div>
    </section>
  );
}
