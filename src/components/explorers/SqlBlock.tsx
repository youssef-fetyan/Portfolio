'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useDict } from '@/context/hooks';
import { copyToClipboard } from '@/lib/clipboard';
import { Ltr } from '@/components/primitives/Ltr';

export interface SqlBlockProps {
  readonly code: string;
  readonly language?: string;
  readonly label?: string;
}

export function SqlBlock({ code, language, label }: SqlBlockProps) {
  const dict = useDict();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Ltr className="overflow-hidden rounded-[8px] border border-line bg-surface-2">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2 text-xs text-fg-subtle">
        <span className="num truncate font-medium">
          {label ?? language ?? dict.chapter.codeLabel}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-[4px] border border-line px-2.5 text-xs text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[30px]"
        >
          {copied ? (
            <Check size={12} strokeWidth={1.8} aria-hidden="true" className="text-accent-text" />
          ) : (
            <Copy size={12} strokeWidth={1.6} aria-hidden="true" />
          )}
          <span>{copied ? dict.chapter.copiedCode : dict.chapter.copyCode}</span>
        </button>
      </div>
      <pre className="num overflow-x-auto p-3.5 text-xs leading-[1.65] text-fg">
        <code>{code}</code>
      </pre>
    </Ltr>
  );
}
