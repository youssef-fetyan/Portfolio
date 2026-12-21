import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface LtrProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function Ltr({ children, className, style }: LtrProps) {
  return (
    <div dir="ltr" style={style} className={cn('text-start', className)}>
      {children}
    </div>
  );
}
