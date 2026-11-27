'use client';

import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { lockScroll, unlockScroll } from './SmoothScroll';

/**
 * First-visit-per-session preloader. Server-rendered but hidden by CSS unless the inline
 * head script added `html.show-preloader` (JS on, no reduced motion, not seen this
 * session). That script also removes the class after 4.5s as a failsafe, so it can never
 * cover the page. Signals the hero intro with a `mcc:intro` event.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = ref.current;
    const finish = () => {
      html.classList.remove('show-preloader');
      try {
        sessionStorage.setItem('mcc-loaded', '1');
      } catch {}
      unlockScroll('preloader');
      window.dispatchEvent(new Event('mcc:intro'));
    };
    if (!el || !html.classList.contains('show-preloader')) return;

    lockScroll('preloader');
    const sides = el.querySelectorAll<SVGPathElement>('[data-side]');
    const counter = el.querySelector<HTMLElement>('[data-counter]');
    const mark = el.querySelector<HTMLElement>('[data-mark]');
    const short = window.matchMedia('(max-width: 1023.98px)').matches;
    const d = short ? 0.75 : 1;
    const obj = { v: 0 };

    const tl = gsap.timeline({ onComplete: finish });
    sides.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    tl.to(sides, { strokeDashoffset: 0, duration: 0.9 * d, ease: 'power2.inOut', stagger: 0.18 * d }, 0)
      .to(obj, { v: 100, duration: 1.3 * d, ease: 'power2.inOut', onUpdate: () => { if (counter) counter.textContent = String(Math.round(obj.v)).padStart(3, '0'); } }, 0)
      .from(mark, { yPercent: 110, duration: 0.8 * d, ease: 'expo.out' }, 0.35 * d)
      .to(el.querySelector('[data-pre-inner]'), { opacity: 0, y: -24, duration: 0.4, ease: 'power2.in' }, '+=0.1')
      .to(el, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, '-=0.15')
      .call(() => window.dispatchEvent(new Event('mcc:intro')), [], '-=0.45');

    return () => {
      tl.kill();
      finish();
    };
  }, []);

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div data-pre-inner="" className="flex flex-col items-center gap-6">
        <svg viewBox="0 0 120 104" className="h-24 w-28 overflow-visible" fill="none" strokeWidth="5" strokeLinecap="round">
          <path data-side="" d="M60 4 L8 98" stroke="#2B8FD6" />
          <path data-side="" d="M60 4 L112 98" stroke="#F2A33A" />
          <path data-side="" d="M8 98 L112 98" stroke="#6DBE45" />
        </svg>
        <div className="overflow-hidden">
          <p data-mark="" className="font-display text-3xl tracking-tight text-paper">
            MODERN <span className="text-red-brand">CONSTRUCTION</span> COMPANY
          </p>
        </div>
        <p className="label tabular-nums text-paper/60">
          <span data-counter="">000</span>
        </p>
      </div>
    </div>
  );
}
