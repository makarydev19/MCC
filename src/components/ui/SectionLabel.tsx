import { cn } from '@/libs/utils';

export function SectionLabel({ children, className, tone = 'red' }: { children: React.ReactNode; className?: string; tone?: 'red' | 'paper' }) {
  return (
    <p data-fade="" className={cn('label flex items-center gap-3', tone === 'red' ? 'text-red' : 'text-paper/70', className)}>
      <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
      {children}
    </p>
  );
}
