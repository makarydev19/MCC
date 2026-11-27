'use client';

import Link from 'next/link';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { Links, company } from '@/content/site';
import { lockScroll, unlockScroll } from '@/animations/SmoothScroll';
import { Facebook } from '@/components/ui/icons';

const noopSubscribe = () => () => {};
const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Full-screen menu below 1024px. Portalled to <body>: the header moves with a transform
 * (hide on scroll), and a transformed ancestor would become the containing block of this
 * fixed panel and clip it to the header box. The header (z-60) stays above the panel
 * (z-55) so its Close button remains visible and tappable.
 */
export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    lockScroll('menu');
    const toggle = document.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]');
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        toggle?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const sel = 'a[href], button:not([disabled])';
      const header = document.querySelector('.site-header');
      const items = [
        ...Array.from(header?.querySelectorAll<HTMLElement>(sel) ?? []),
        ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>(sel) ?? []),
      ].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      unlockScroll('menu');
    };
  }, [open, onClose]);

  const panel: Variants = reduce
    ? { closed: { opacity: 0 }, open: { opacity: 1, transition: { duration: 0.2 } } }
    : {
        closed: { y: '-100%', transition: { duration: 0.6, ease: EASE, delay: 0.15 } },
        open: { y: '0%', transition: { duration: 0.7, ease: EASE } },
      };
  const item: Variants = reduce
    ? { closed: { y: 0, opacity: 0 }, open: { y: 0, opacity: 1 } }
    : {
        closed: { y: '110%', transition: { duration: 0.35, ease: EASE } },
        open: (i: number) => ({ y: '0%', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 } }),
      };

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent=""
          variants={panel}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-[55] overflow-y-auto overscroll-contain bg-ink text-paper lg:hidden"
        >
          <div className="container-x flex min-h-full flex-col pt-[calc(var(--header-h)+32px)] pb-10">
            <nav aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {Links.map((l, i) => {
                  const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
                  return (
                    <li key={l.id} className="overflow-hidden border-b border-white/10">
                      <motion.div custom={i} variants={item}>
                        <Link
                          href={l.href}
                          onClick={onClose}
                          aria-current={active ? 'page' : undefined}
                          className="display flex items-baseline justify-between py-3 text-[clamp(2.25rem,10vw,4rem)] leading-none aria-[current=page]:text-red-soft"
                        >
                          <span>{l.title}</span>
                          <span className="label text-mute">0{l.id}</span>
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: reduce ? 0 : 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="mt-auto flex flex-col gap-3 pt-10 text-sm text-mute"
            >
              <a href={`mailto:${company.email}`} className="text-paper">{company.email}</a>
              <p>{company.address}</p>
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-paper">
                <Facebook /> Facebook
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
