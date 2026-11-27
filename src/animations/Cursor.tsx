'use client';

import { useEffect, useRef } from 'react';
import { gsap, FINE_POINTER_MQ, prefersReducedMotion } from './gsap';

/**
 * Desktop-only cursor (fine pointer, no reduced motion): a dot, a lagging ring that turns
 * into a "View" disc over [data-cursor="view"], and magnetic pull on [data-magnetic].
 * Not rendered into the layout box at all on touch devices (CSS hides it, no listeners).
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER_MQ).matches || prefersReducedMotion()) return;
    const d = dot.current!;
    const r = ring.current!;
    document.documentElement.classList.add('has-cursor');

    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3.out' });
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3.out' });
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3.out' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3.out' });

    let magnet: HTMLElement | null = null;
    let mx: ((v: number) => void) | null = null;
    let my: ((v: number) => void) | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      gsap.set([d, r], { autoAlpha: 1 });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      if (magnet && mx && my) {
        const b = magnet.getBoundingClientRect();
        mx((e.clientX - (b.left + b.width / 2)) * 0.3);
        my((e.clientY - (b.top + b.height / 2)) * 0.3);
      }
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const view = t?.closest('[data-cursor="view"]');
      const link = t?.closest('a, button, [role="button"], input, select, textarea, label');
      r.dataset.state = view ? 'view' : link ? 'link' : '';
      const m = t?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (m !== magnet) {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        magnet = m;
        mx = m ? gsap.quickTo(m, 'x', { duration: 0.4, ease: 'power3.out' }) : null;
        my = m ? gsap.quickTo(m, 'y', { duration: 0.4, ease: 'power3.out' }) : null;
      }
    };

    const onLeave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.2 });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-layer">
      <div ref={ring} className="cursor-ring">
        <span className="cursor-label">View</span>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
