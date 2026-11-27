import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from './icons';
import { cn } from '@/libs/utils';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'red' | 'ghost' | 'ghost-paper';
  className?: string;
  external?: boolean;
};

export function LinkButton({ href, children, variant = 'red', className, external }: Props) {
  const cls = cn('btn', `btn-${variant}`, className);
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="btn-arrow" />
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} data-magnetic="" target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-magnetic="">
      {inner}
    </Link>
  );
}
