'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, FINE_POINTER_MQ, prefersReducedMotion } from './gsap';

/* Module singleton so components outside React context can reach Lenis. */
let lenis: Lenis | null = null;
const locks = new Set<string>();

export const getLenis = () => lenis;

function applyLocks() {
  const locked = locks.size > 0;
  // Native scroll (touch, reduced motion) locks with overflow; Lenis is stopped too.
  document.documentElement.classList.toggle('scroll-locked', locked);
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
}

export function lockScroll(reason: string) {
  locks.add(reason);
  applyLocks();
}

export function unlockScroll(reason: string) {
  locks.delete(reason);
  applyLocks();
}

/** Scroll to an element (Lenis when running, native smooth otherwise). */
export function scrollToElement(el: HTMLElement, offset = -96) {
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2 });
    return;
  }
  const y = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/**
 * Lenis smooth wheel scrolling for fine pointers only. Touch devices keep native scroll:
 * Lenis does not smooth touch and only adds non-passive listeners and class churn there.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia(FINE_POINTER_MQ).matches) return;

    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    lenis = instance;
    applyLocks();
    instance.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      if (!mq.matches) return;
      instance.destroy();
      gsap.ticker.remove(raf);
      if (lenis === instance) lenis = null;
    };
    mq.addEventListener('change', onMq);

    return () => {
      mq.removeEventListener('change', onMq);
      gsap.ticker.remove(raf);
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  // New route: Next scrolls the window to the top; keep Lenis' internal position in sync.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
