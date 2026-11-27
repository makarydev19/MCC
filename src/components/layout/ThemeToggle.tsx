'use client';

import { Moon, Sun } from '@/components/ui/icons';
import { cn } from '@/libs/utils';

/**
 * Dark/light toggle. Same storage contract as the original site:
 * localStorage["mcc-theme"] = "true" for dark, removed for light. The class flips once
 * on <html>; nothing tweens colours (no per-frame full-document restyles).
 * Icons swap with CSS, so there is no hydration-dependent state.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const html = document.documentElement;
    const dark = !html.classList.contains('dark');
    html.classList.toggle('dark', dark);
    try {
      if (dark) localStorage.setItem('mcc-theme', 'true');
      else localStorage.removeItem('mcc-theme');
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={cn('inline-flex size-11 items-center justify-center rounded-full transition-colors hover:text-red', className)}
    >
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </button>
  );
}
