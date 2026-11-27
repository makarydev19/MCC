'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SmartImage } from '@/components/ui/SmartImage';
import { ArrowLeft, ArrowRight, Close } from '@/components/ui/icons';
import { lockScroll, unlockScroll } from '@/animations/SmoothScroll';
import { cn } from '@/libs/utils';

const noopSubscribe = () => () => {};

/** Project photo grid + accessible lightbox (arrows, Esc, swipe, focus trap). */
export function ProjectGallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const n = images.length;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + n) % n));
    },
    [n]
  );
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    lockScroll('lightbox');
    const t = window.setTimeout(() => dialogRef.current?.querySelector<HTMLElement>('[data-close]')?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      unlockScroll('lightbox');
    };
  }, [open === null, close, go]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open === null) lastFocus.current?.focus({ preventScroll: true });
  }, [open]);

  if (!n) return null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        {images.map((src, i) => (
          <li key={`${src}-${i}`} className={cn(i % 5 === 0 && 'col-span-2 md:col-span-2 md:row-span-2')}>
            <button
              type="button"
              data-cursor="view"
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(i);
              }}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden bg-bg-2"
              aria-label={`Open photo ${i + 1} of ${n}`}
            >
              <SmartImage
                src={src}
                alt={`${name}, photo ${i + 1}`}
                fill
                sizes={i % 5 === 0 ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
                quality={70}
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open !== null && (
              <motion.div
                key="lightbox"
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${name} photos`}
                data-lenis-prevent=""
                className="fixed inset-0 z-[85] flex flex-col bg-ink/95 text-paper"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between px-4 py-4 md:px-8">
                  <p className="label tabular-nums text-mute">
                    {String(open + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                  </p>
                  <button type="button" data-close="" onClick={close} aria-label="Close gallery" className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
                    <Close />
                  </button>
                </div>
                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence initial={false} custom={dir} mode="popLayout">
                    <motion.div
                      key={open}
                      custom={dir}
                      className="absolute inset-4 md:inset-x-24 md:inset-y-4"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 80 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -80 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      drag={n > 1 ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.4}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -60) go(1);
                        else if (info.offset.x > 60) go(-1);
                      }}
                    >
                      <SmartImage src={images[open]} alt={`${name}, photo ${open + 1}`} fill sizes="100vw" quality={80} className="object-contain" draggable={false} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                {n > 1 && (
                  <div className="flex items-center justify-center gap-4 py-5">
                    <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
                      <ArrowLeft />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label="Next photo" className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
                      <ArrowRight />
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
