import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface KbdProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function Kbd({ children, className }: KbdProps) {
  return (
    <kbd
      dir="ltr"
      className={cn(
        'num inline-flex items-center rounded-[4px] border border-line bg-surface-2 px-1.5 py-0.5 text-[0.7rem] font-medium text-fg-muted',
        className,
      )}
    >
      {children}
    </kbd>
  );
}
