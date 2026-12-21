import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const BASE_CLASSES =
  'inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50';

const VARIANT_CLASSES: Readonly<Record<Variant, string>> = {
  primary: 'bg-cta text-cta-fg hover:bg-cta-hover',
  secondary: 'border border-line bg-surface text-fg hover:border-line-strong hover:bg-surface-hover',
  ghost: 'text-fg-muted hover:bg-surface-2 hover:text-fg',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: Variant;
  readonly children: ReactNode;
}

export function Button({ variant = 'secondary', className, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  readonly variant?: Variant;
  readonly children: ReactNode;
}

export function LinkButton({ variant = 'secondary', className, children, ...rest }: LinkButtonProps) {
  return (
    <a className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)} {...rest}>
      {children}
    </a>
  );
}
