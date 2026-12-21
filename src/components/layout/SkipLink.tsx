import type { Dictionary } from '@/i18n/dictionaries/en';

export interface SkipLinkProps {
  readonly dict: Dictionary;
}

export function SkipLink({ dict }: SkipLinkProps) {
  return (
    <a
      href="#main-content"
      className="pointer-events-none fixed start-4 top-4 z-50 -translate-y-24 rounded-[6px] bg-cta px-4 py-2 text-sm font-medium text-cta-fg opacity-0 transition-transform duration-150 focus:pointer-events-auto focus:translate-y-0 focus:opacity-100"
    >
      {dict.skipToContent}
    </a>
  );
}
