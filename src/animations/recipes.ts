'use client';

import { gsap, ScrollTrigger, SplitText } from './gsap';

/**
 * Declarative scroll recipes, applied by <MotionScope> to elements inside its own subtree.
 * Every scroll start uses clamp() so elements near the end of a short page still resolve
 * (a start below the max scroll would otherwise never fire and leave content hidden).
 */

const toArray = (root: ParentNode, sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel));

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
function refreshSoon() {
  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
}

/**
 * Masked line reveal. Lines slide up out of their masks, then the split is reverted so the
 * real text reflows on later resizes. `aria: 'auto'` keeps the text readable for AT.
 */
export function lineReveal(el: HTMLElement, opts: { trigger?: Element | null; delay?: number } = {}) {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'auto' });
  gsap.set(el, { autoAlpha: 1 });
  return gsap.from(split.lines, {
    yPercent: 110,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.08,
    delay: opts.delay ?? 0,
    scrollTrigger: opts.trigger ? { trigger: opts.trigger, start: 'clamp(top 88%)', once: true } : undefined,
    onComplete: () => {
      const h = el.offsetHeight;
      split.revert();
      if (el.offsetHeight !== h) refreshSoon();
    },
  });
}

/** Above-the-fold intro: lines + [data-intro] fades, then drop the CSS pre-hide. */
export function playIntro(root: HTMLElement) {
  const lines = toArray(root, '[data-split="intro"]');
  const fades = toArray(root, '[data-intro]');
  lines.forEach((el, i) => lineReveal(el, { delay: 0.1 + i * 0.12 }));
  if (fades.length) {
    gsap.from(fades, { y: 20, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.25 });
  }
  document.documentElement.classList.remove('js-intro');
}

export type RecipeContext = { desktop: boolean; root: HTMLElement };

export function applyRecipes({ desktop, root }: RecipeContext) {
  const cleanups: Array<() => void> = [];

  // Headlines: masked line reveals on enter (both breakpoints: lines, never chars).
  toArray(root, '[data-split]').forEach((el) => {
    if (el.dataset.split === 'intro') return; // handled by the hero intro
    lineReveal(el, { trigger: el });
  });

  // Statement: per-word opacity scrub on desktop; a single line reveal on mobile.
  toArray(root, '[data-scrub-words]').forEach((el) => {
    if (!desktop) {
      lineReveal(el, { trigger: el });
      return;
    }
    const split = SplitText.create(el, { type: 'words', wordsClass: 'split-word', aria: 'auto' });
    gsap.fromTo(
      split.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'clamp(top 80%)', end: 'clamp(bottom 45%)', scrub: 0.6 },
      }
    );
    cleanups.push(() => split.revert());
  });

  // Fade-ups (opacity, not autoAlpha, so links stay in the tab order).
  toArray(root, '[data-fade]').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay: Number(el.dataset.fadeDelay ?? 0),
      scrollTrigger: { trigger: el, start: 'clamp(top 90%)', once: true },
    });
  });

  // Staggered groups: direct children fade up together.
  toArray(root, '[data-stagger]').forEach((el) => {
    const items = Array.from(el.children) as HTMLElement[];
    if (!items.length) return;
    gsap.from(items, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'clamp(top 88%)', once: true },
    });
  });

  // Image reveals: MCC triangle opening into a rectangle (desktop, one-shot clip-path);
  // transform/opacity only on mobile.
  toArray(root, '[data-reveal-img]').forEach((el) => {
    const inner = el.querySelector<HTMLElement>('[data-reveal-inner]');
    const st = { trigger: el, start: 'clamp(top 85%)', once: true };
    if (desktop) {
      gsap.fromTo(
        el,
        { clipPath: 'polygon(50% 58%, 50% 58%, 76% 100%, 24% 100%)' },
        { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: st, clearProps: 'clipPath' }
      );
    } else {
      gsap.from(el, { opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: st });
    }
    if (inner) gsap.from(inner, { scale: desktop ? 1.25 : 1.12, duration: desktop ? 1.6 : 1.1, ease: 'expo.out', scrollTrigger: st });
  });

  // Parallax: inner layer drifts while its frame crosses the viewport (numeric scrub).
  toArray(root, '[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 8) * (desktop ? 1 : 0.6);
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      }
    );
  });

  // Inset frame grows to full bleed (services hero photo).
  toArray(root, '[data-grow]').forEach((el) => {
    gsap.fromTo(
      el,
      { scale: desktop ? 0.82 : 0.9 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 95%', end: desktop ? 'top 20%' : 'top 15%', scrub: 0.6 },
      }
    );
  });

  // Count-up. The SSR text already holds the final value (no-JS / reduced motion).
  toArray(root, '[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (!Number.isFinite(end)) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'clamp(top 92%)', once: true },
      onStart: () => {
        el.textContent = '0';
      },
      onUpdate: () => {
        el.textContent = String(Math.round(obj.v));
      },
    });
  });

  // Pinned horizontal gallery (desktop only; native scroll-snap below 1024px).
  if (desktop) {
    toArray(root, '[data-hscroll]').forEach((section) => {
      const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
      const bar = section.querySelector<HTMLElement>('[data-hscroll-progress]');
      const viewport = track?.parentElement;
      if (!track || !viewport) return;
      section.classList.add('is-pinned');
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance(), ease: 'none' }, 0);
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
      cleanups.push(() => section.classList.remove('is-pinned'));
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
