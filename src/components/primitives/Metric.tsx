import { cn } from '@/lib/cn';

export interface MetricProps {
  readonly value: string;
  readonly size?: 'sm' | 'md' | 'lg' | 'xl';
  readonly className?: string;
}

const SIZE_CLASSES: Readonly<Record<NonNullable<MetricProps['size']>, string>> = {
  sm: 'text-[0.8125rem] font-medium leading-[1.5]',
  md: 'text-base font-medium leading-[1.3]',
  lg: 'text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.015em]',
  xl: 'text-[clamp(2rem,2.5vw+1rem,3rem)] font-semibold leading-none tracking-[-0.025em]',
};

export function Metric({ value, size = 'md', className }: MetricProps) {
  return (
    <bdi dir="ltr" className={cn('num inline-block', SIZE_CLASSES[size], className)}>
      {value}
    </bdi>
  );
}
