'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ, fontsReady, whenIntroReady, prefersReducedMotion } from './gsap';
import { applyRecipes, playIntro } from './recipes';

/**
 * Wraps a page's content and applies the data-attribute recipes (recipes.ts) to its own
 * subtree. It is rendered INSIDE each page, so its effect runs only after that page has
 * hydrated (GSAP never splits DOM React has not hydrated yet: that is React #418).
 */
export function MotionScope({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = ref.current;
      if (!root || !contextSafe) return;
      let mm: gsap.MatchMedia | null = null;
      let alive = true;
      fontsReady().then(
        contextSafe(() => {
          if (!alive) return;
          mm = gsap.matchMedia();
          mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (c) => {
            const { desktop, mobile } = c.conditions as { desktop: boolean; mobile: boolean };
            if (!desktop && !mobile) return; // reduced motion: static page
            return applyRecipes({ desktop, root });
          });
          ScrollTrigger.refresh();
        })
      );
      const hasIntro = root.querySelector('[data-split="intro"], [data-intro]');
      if (!hasIntro || prefersReducedMotion()) {
        document.documentElement.classList.remove('js-intro');
      } else {
        Promise.all([fontsReady(), whenIntroReady()]).then(
          contextSafe(() => {
            if (alive) playIntro(root);
          })
        );
      }
      return () => {
        alive = false;
        mm?.revert();
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
