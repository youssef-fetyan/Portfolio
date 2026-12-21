import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  readonly id?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly meta?: string;
  readonly className?: string;
}

export function SectionHeading({ id, title, subtitle, meta, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2
          id={id}
          className="text-[clamp(1.625rem,1.8vw+1rem,2.125rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-fg rtl:leading-[1.4] rtl:tracking-normal"
        >
          {title}
        </h2>
        {meta ? (
          <span className="num text-xs font-medium text-fg-muted">{meta}</span>
        ) : null}
      </div>
      {subtitle ? (
        <p className="max-w-[66ch] text-base text-fg-muted">{subtitle}</p>
      ) : null}
    </div>
  );
}
