import type { ReactNode } from 'react';
import { RevealImage } from '@/components/ui/RevealImage';

/** Ink hero for inner pages: photo with parallax, label, split headline. */
export function PageHero({ label, title, children, image, imageAlt = '' }: { label: string; title: ReactNode; children?: ReactNode; image: string; imageAlt?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-10">
        <RevealImage src={image} alt={imageAlt} sizes="100vw" className="h-full w-full" priority parallax={8} noReveal />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/20" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />
      </div>
      <div className="container-x flex min-h-[72svh] flex-col justify-end pt-[calc(var(--header-h)+48px)] pb-14 lg:min-h-[86svh] lg:pb-20">
        <p data-intro="" className="label flex items-center gap-3 text-red-soft">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
          {label}
        </p>
        <h1 data-split="intro" className="display mt-6 max-w-6xl text-hero">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
