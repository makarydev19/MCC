'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

/**
 * Enter curtain for client-side navigations (rendered by template.tsx, which remounts on
 * every route change). Skipped on the first load (the preloader owns that moment), so the
 * server HTML never contains a covering element.
 */
let firstMount = true;

export function PageCurtain() {
  const reduce = useReducedMotion();
  const [show] = useState(() => {
    if (typeof window === 'undefined') return false;
    const s = !firstMount;
    firstMount = false;
    return s;
  });
  if (!show || reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink"
      style={{ transformOrigin: '50% 0%' }}
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
    >
      <motion.span
        className="font-display text-[clamp(3rem,10vw,8rem)] leading-none text-paper"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        MCC
      </motion.span>
    </motion.div>
  );
}
