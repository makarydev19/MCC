import Image from 'next/image';
import { Services, servicesPage } from '@/content/site';
import { RevealImage } from '@/components/ui/RevealImage';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { cn } from '@/libs/utils';

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x pt-[calc(var(--header-h)+64px)] pb-14 lg:pt-[calc(var(--header-h)+96px)] lg:pb-20">
        <p data-intro="" className="label flex items-center gap-3 text-red-soft">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
          {servicesPage.heroKicker}
        </p>
        <h1 data-split="intro" className="display mt-6 text-hero">
          Comprehensive <span className="text-red-soft">Construction</span> Solutions
        </h1>
      </div>
      <div className="px-4 pb-4 md:px-8 md:pb-8 lg:px-14 lg:pb-14">
        <div data-grow="" className="relative aspect-[4/5] origin-top overflow-hidden sm:aspect-[16/10] lg:aspect-[21/9]">
          <div data-parallax="10" className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
            <SmartImage src={servicesPage.heroImage} alt="MCC villas under construction" fill priority sizes="100vw" quality={70} className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-overview" className="relative py-24 lg:py-36">
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative">
        <SectionLabel>Our Services</SectionLabel>
        <h2 id="services-overview" data-split="" className="display mt-6 max-w-4xl text-h2">
          Our <span className="text-red">five</span> service lines
        </h2>
        <ul data-stagger="" className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {Services.map((s) => (
            <li key={s.id} className="bg-bg">
              <a href={`#${s.slug}`} className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-bg-2">
                <span className="label text-fg-2 tabular-nums">{s.num}</span>
                <span className="relative mx-auto block aspect-square w-28 lg:w-full lg:max-w-[150px]">
                  <Image src={s.img} alt="" fill sizes="150px" className="object-contain transition-transform duration-700 group-hover:-translate-y-1" />
                </span>
                <span className="display text-xl leading-tight group-hover:text-red">{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServicesDetails() {
  return (
    <div className="pb-24 lg:pb-36">
      {Services.map((s, i) => (
        <section key={s.id} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-24 border-t border-line py-20 lg:py-28">
          <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2 lg:col-start-7')}>
              <span aria-hidden="true" className="display outline-num block text-[clamp(5rem,3rem+10vw,12rem)] leading-[0.8]">
                {s.num}
              </span>
              <h2 id={`${s.slug}-title`} data-split="" className="display mt-6 text-h3 lg:text-[clamp(2.25rem,1rem+2.8vw,4rem)]">
                {s.title}
              </h2>
              <p data-fade="" className="mt-8 max-w-2xl text-lead text-fg-2">
                {s.works}
              </p>
            </div>
            <div className={cn('lg:col-span-5', i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8')}>
              <div className="lg:sticky lg:top-28">
                <RevealImage src={s.img2} alt={s.title} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] lg:max-h-[75svh]" />
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
