import { SmartImage } from './SmartImage';
import { cn } from '@/libs/utils';

type Props = {
  src: string | null | undefined;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** yPercent drift while the frame crosses the viewport (0 = none). */
  parallax?: number;
  /** Skip the triangle reveal (e.g. above-the-fold images). */
  noReveal?: boolean;
};

/**
 * Photo frame with the MCC triangle reveal (data-reveal-img) and optional parallax.
 * Static and fully visible without JS; recipes.ts animates it.
 */
export function RevealImage({ src, alt, sizes, className, imgClassName, priority, parallax = 0, noReveal }: Props) {
  return (
    <div data-reveal-img={noReveal ? undefined : ''} className={cn('relative overflow-hidden bg-bg-2', className)}>
      <div data-reveal-inner="" className="absolute inset-0">
        <div data-parallax={parallax ? String(parallax) : undefined} className={cn('absolute inset-x-0', parallax ? '-top-[10%] -bottom-[10%]' : 'inset-y-0')}>
          <SmartImage src={src} alt={alt} fill sizes={sizes} priority={priority} quality={70} className={cn('object-cover', imgClassName)} />
        </div>
      </div>
    </div>
  );
}
