'use client';

import { useEffect, useRef, useState } from 'react';
import { SmartImage } from '@/components/ui/SmartImage';
import { HomeBackgrounds, hero, CountsBox } from '@/content/site';
import { gsap, useGSAP, MQ } from '@/animations/gsap';
import { cn } from '@/libs/utils';

const INTERVAL = 5500;

/**
 * Home hero: crossfading Ken Burns stack of the 15 home photos. Only the previous, current
 * and next images are mounted (the original loaded all 15 full-size photos at once).
 * The headline intro is driven by MotionScope (data-split="intro" / data-intro).
 */
export function Hero() {
  const [{ index, prev }, setSlide] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null });
  const ref = useRef<HTMLElement>(null);
  const n = HomeBackgrounds.length;

  useEffect(() => {
    if (window.matchMedia(MQ.reduce).matches) return;
    let id = 0;
    const start = () => {
      id = window.setInterval(() => {
        setSlide((s) => ({ prev: s.index, index: (s.index + 1) % n }));
      }, INTERVAL);
    };
    const onVis = () => {
      window.clearInterval(id);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [n]);

  // Scroll-out: media drifts down and the copy rises (numeric scrub, transform only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (c) => {
        const { desktop } = c.conditions as { desktop: boolean };
        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 0.5 };
        gsap.to('[data-hero-media]', { yPercent: desktop ? 18 : 10, ease: 'none', scrollTrigger: st });
        gsap.to('[data-hero-copy]', { yPercent: desktop ? -12 : -6, ease: 'none', scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const next = (index + 1) % n;
  const mounted = Array.from(new Set([prev, index, next].filter((v): v is number => v !== null)));

  return (
    <section ref={ref} aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <div data-hero-media="" className="absolute inset-0 -z-10">
        {mounted.map((i) => (
          <div
            key={i}
            className={cn('absolute inset-0 transition-opacity duration-[1400ms] ease-out', i === index ? 'opacity-100' : 'opacity-0')}
            aria-hidden={i !== index}
          >
            <div className={cn('absolute inset-0', i === index && 'kenburns')}>
              <SmartImage
                src={HomeBackgrounds[i]}
                alt={i === index ? 'Modern Construction Company project' : ''}
                fill
                sizes="100vw"
                quality={70}
                priority={i === 0}
                className="object-cover"
              />
            </div>
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/70 to-transparent" />
      </div>

      <div data-hero-copy="" className="container-x flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+40px)] pb-8 lg:pb-12">
        <p data-intro="" className="label flex items-center gap-3 text-red-soft">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
          {hero.eyebrow}
        </p>
        <h1 data-split="intro" className="display mt-6 max-w-[14ch] text-hero">
          {hero.titleBefore} <span className="text-red-soft">{hero.titleAccent}</span>
        </h1>

        <div data-intro="" className="mt-12 grid grid-cols-2 gap-px border-t border-white/15 pt-6 sm:grid-cols-4 lg:mt-16">
          {CountsBox.map((c) => (
            <div key={c.id} className="flex items-baseline gap-2 py-1">
              <span className="display text-2xl tabular-nums lg:text-4xl">{c.num}+</span>
              <span className="label text-mute">{c.title}</span>
            </div>
          ))}
        </div>
        <div data-intro="" className="mt-6 flex items-center justify-between text-mute">
          <span className="label">Scroll to explore</span>
          <span className="label tabular-nums" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
