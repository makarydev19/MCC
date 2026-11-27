'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useSyncExternalStore } from 'react';
import { Close } from './icons';

type Toast = { id: number; title: string; description: string; tone: 'success' | 'error' };

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function toast(t: Omit<Toast, 'id'>) {
  const id = nextId++;
  toasts = [{ ...t, id }]; // one at a time
  emit();
  setTimeout(() => dismiss(id), 6000);
}

function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const empty: Toast[] = [];

export function Toaster() {
  const list = useSyncExternalStore(subscribe, () => toasts, () => empty);
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-[80] flex flex-col items-end gap-2 sm:left-auto sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {list.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-4 border border-line bg-bg p-4 text-fg shadow-[0_20px_60px_-20px_rgb(0_0_0/0.35)]"
          >
            <span aria-hidden="true" className={t.tone === 'success' ? 'mt-1.5 size-2 shrink-0 rounded-full bg-[#6DBE45]' : 'mt-1.5 size-2 shrink-0 rounded-full bg-red'} />
            <div className="flex-1">
              <p className="font-semibold">{t.title}</p>
              <p className="mt-1 text-sm text-fg-2">{t.description}</p>
            </div>
            <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss notification" className="-m-2 p-2 text-fg-2 hover:text-fg">
              <Close width={18} height={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
