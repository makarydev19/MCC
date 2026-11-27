import { chairman } from '@/content/site';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { RevealImage } from '@/components/ui/RevealImage';
import { cn } from '@/libs/utils';

export function Chairman() {
  return (
    <section aria-labelledby="chairman-title" className="py-24 lg:py-40">
      <div className="container-x">
        <SectionLabel>{chairman.title}</SectionLabel>
        <h2 id="chairman-title" data-split="" className="display mt-6 max-w-5xl text-h2">
          Building trust and <span className="text-red">excellence</span> from the foundation up
        </h2>

        <div className="mt-16 flex flex-col gap-20 lg:mt-28 lg:gap-36">
          {chairman.blocks.map((b, i) => (
            <article key={b.heading} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <RevealImage
                src={b.image}
                alt={b.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={cn('aspect-[4/3] lg:col-span-6', i % 2 === 1 && 'lg:order-2 lg:col-start-7')}
                parallax={8}
              />
              <div className={cn('lg:col-span-5', i % 2 === 0 ? 'lg:col-start-8' : 'lg:order-1 lg:col-start-1')}>
                <p className="label text-fg-2 tabular-nums" data-fade="">
                  0{i + 1}
                </p>
                <h3 data-split="" className="display mt-4 text-h3 lg:text-[clamp(2rem,1rem+2.2vw,3.25rem)]">
                  {b.heading}
                </h3>
                <p data-fade="" className="mt-6 text-lead text-fg-2">
                  {b.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
