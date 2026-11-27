import Image from 'next/image';
import { Clients } from '@/content/site';
import { SectionLabel } from '@/components/ui/SectionLabel';

function Row({ logos, reverse }: { logos: string[]; reverse?: boolean }) {
  const tile = (src: string, i: number, dup?: boolean) => (
    <li key={`${dup ? 'd' : 'o'}-${i}`} data-dup={dup ? '' : undefined} aria-hidden={dup ? true : undefined} className="shrink-0">
      <div className="relative flex h-24 w-40 items-center justify-center bg-white p-4 md:h-28 md:w-48">
        <Image src={src} alt={dup ? '' : 'MCC client logo'} width={160} height={90} sizes="160px" className="h-full w-full object-contain" />
      </div>
    </li>
  );
  return (
    <div className="marquee overflow-hidden">
      <ul
        className="marquee-track flex w-max gap-3 md:gap-4"
        data-reverse={reverse ? 'true' : undefined}
        style={{ ['--marquee-duration' as string]: `${logos.length * 3.2}s` }}
      >
        {logos.map((s, i) => tile(s, i))}
        {logos.map((s, i) => tile(s, i, true))}
      </ul>
    </div>
  );
}

export function ClientsMarquee() {
  const half = Math.ceil(Clients.length / 2);
  return (
    <section aria-labelledby="clients-title" className="overflow-hidden py-24 lg:py-36">
      <div className="container-x mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel>Our Clients</SectionLabel>
          <h2 id="clients-title" data-split="" className="display mt-6 max-w-4xl text-h2">
            Trusted by <span className="text-red">world class</span> companies
          </h2>
        </div>
      </div>
      <div className="flex flex-col gap-3 md:gap-4">
        <Row logos={Clients.slice(0, half)} />
        <Row logos={Clients.slice(half)} reverse />
      </div>
      <p data-fade="" className="container-x mt-10 text-fg-2">and many more...</p>
    </section>
  );
}
