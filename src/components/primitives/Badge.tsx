import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface BadgeProps {
  readonly children: ReactNode;
  readonly variant?: 'neutral' | 'accent' | 'status';
  readonly className?: string;
}

const VARIANT_CLASSES: Readonly<Record<NonNullable<BadgeProps['variant']>, string>> = {
  neutral: 'border-line bg-surface-2 text-fg-muted',
  accent: 'border-accent/30 bg-accent-soft text-accent-text',
  status: 'border-accent-2/30 bg-surface-2 text-accent-2',
};

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'num inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[0.75rem] font-medium leading-[1.4]',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
