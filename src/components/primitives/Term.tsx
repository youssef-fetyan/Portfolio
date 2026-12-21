import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TermProps {
  readonly children: ReactNode;
  readonly variant?: 'prose' | 'display';
  readonly nowrap?: boolean;
  readonly className?: string;
}

export function Term({
  children,
  variant = 'prose',
  nowrap = false,
  className,
}: TermProps) {
  return (
    <bdi
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className={cn(
        nowrap ? 'inline-block whitespace-nowrap' : 'inline',
        'text-inherit',
        variant === 'display'
          ? 'font-display [font-weight:inherit] [font-size:inherit]'
          : 'font-sans font-normal rtl:text-[0.96em]',
        className,
      )}
    >
      {children}
    </bdi>
  );
}
