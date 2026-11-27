'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: 'expo.out', duration: 0.9 });
  // Mobile URL-bar show/hide must not trigger a full refresh (jumps, re-splits).
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** gsap.matchMedia conditions. Pins and per-word scrubs only on `desktop`. */
export const MQ = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

/** Fine pointers get Lenis, the custom cursor and magnetic buttons. */
export const FINE_POINTER_MQ = '(hover: hover) and (pointer: fine)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduce).matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_MQ).matches;

/** Web fonts ready (SplitText measures real glyphs), never blocking longer than `timeout`. */
export function fontsReady(timeout = 2000): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return Promise.resolve();
  return Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((r) => setTimeout(r, timeout)),
  ]);
}

/**
 * Resolves when the hero may start its intro: immediately when no preloader is showing,
 * otherwise when the preloader dispatches `mcc:intro` (or after a safety timeout).
 */
export function whenIntroReady(timeout = 4000): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  if (!document.documentElement.classList.contains('show-preloader')) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => {
      window.removeEventListener('mcc:intro', done);
      resolve();
    };
    window.addEventListener('mcc:intro', done);
    setTimeout(done, timeout);
  });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
