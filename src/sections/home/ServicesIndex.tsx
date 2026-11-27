'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Services } from '@/content/site';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowUpRight } from '@/components/ui/icons';
import { gsap, useGSAP, FINE_POINTER_MQ } from '@/animations/gsap';

/**
 * Numbered service rows. Desktop (fine pointer): a photo preview follows the cursor
 * (gsap.quickTo on transforms). Touch: each row shows its own thumbnail.
 */
export function ServicesIndex() {
  const ref = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER_MQ} and (min-width: 1024px) and (prefers-reduced-motion: no-preference)`, () => {
        const section = ref.current!;
        const preview = previewRef.current!;
        const imgs = Array.from(preview.querySelectorAll<HTMLElement>('[data-preview]'));
        const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3.out' });
        const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3.out' });
        gsap.set(preview, { autoAlpha: 0, scale: 0.85 });
        const list = section.querySelector('[data-rows]')!;
        const move = (e: PointerEvent) => {
          const b = section.getBoundingClientRect();
          xTo(e.clientX - b.left);
          yTo(e.clientY - b.top);
        };
        const enterRow = (e: Event) => {
          const i = Number((e.currentTarget as HTMLElement).dataset.index);
          imgs.forEach((img, k) => gsap.to(img, { autoAlpha: k === i ? 1 : 0, duration: 0.35 }));
          gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out' });
        };
        const leave = () => gsap.to(preview, { autoAlpha: 0, scale: 0.85, duration: 0.4, ease: 'power3.out' });
        const rows = Array.from(section.querySelectorAll<HTMLElement>('[data-row]'));
        section.addEventListener('pointermove', move);
        rows.forEach((r) => r.addEventListener('pointerenter', enterRow));
        list.addEventListener('pointerleave', leave);
        return () => {
          section.removeEventListener('pointermove', move);
          rows.forEach((r) => r.removeEventListener('pointerenter', enterRow));
          list.removeEventListener('pointerleave', leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-labelledby="services-title" className="relative py-24 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel>Our Services</SectionLabel>
            <h2 id="services-title" data-split="" className="display mt-6 max-w-4xl text-h2">
              What we <span className="text-red">build</span>
            </h2>
          </div>
          <div data-fade="">
            <LinkButton href="/services" variant="ghost">
              Explore All Services
            </LinkButton>
          </div>
        </div>

        <ul data-rows="" data-stagger="" className="mt-14 border-t border-line lg:mt-20">
          {Services.map((s, i) => (
            <li key={s.id} data-row="" data-index={i} className="border-b border-line">
              <Link
                href={`/services#${s.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 transition-colors sm:gap-8 lg:py-9"
              >
                <span className="label w-8 text-fg-2 tabular-nums">{s.num}</span>
                <span className="display text-h3 transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2 group-hover:text-red lg:text-[clamp(2rem,1rem+2.4vw,3.5rem)]">
                  {s.title}
                </span>
                <span className="flex items-center gap-4">
                  <span className="relative block size-16 overflow-hidden sm:size-20 lg:hidden">
                    <SmartImage src={s.img2} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <ArrowUpRight className="hidden size-7 text-fg-2 transition-transform duration-500 group-hover:rotate-45 group-hover:text-red lg:block" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-following preview (desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 -mt-[150px] -ml-[120px] hidden h-[300px] w-[240px] overflow-hidden opacity-0 lg:block"
      >
        {Services.map((s) => (
          <div key={s.id} data-preview="" className="absolute inset-0 opacity-0">
            <SmartImage src={s.img2} alt="" fill sizes="240px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
