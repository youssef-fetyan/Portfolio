'use client';

import { useDict, useT } from '@/context/hooks';
import { RichText } from '@/components/primitives/RichText';
import type { Evidence } from '@/types/content';
import type { ReceiptSelection } from './receipt-types';

export interface MetricReceiptProps {
  readonly receipt: ReceiptSelection | null;
  readonly compact?: boolean;
}

function evidenceSourceText(evidence: Evidence): { readonly label: string; readonly quote?: string } {
  switch (evidence.kind) {
    case 'audit':
      return { label: `PROJECTS_AUDIT.md · ${evidence.section}`, quote: evidence.quote };
    case 'resume':
      return { label: 'resume-source.ts', quote: evidence.quote };
    case 'source-file':
      return { label: evidence.path };
    case 'extracted':
      return { label: `${evidence.script} → ${evidence.output}` };
    case 'derived':
      return { label: evidence.formula };
    case 'attested':
      return { label: evidence.source };
  }
}

export function MetricReceipt({ receipt, compact = false }: MetricReceiptProps) {
  const dict = useDict();
  const t = useT();

  if (!receipt) {
    return (
      <div className="space-y-1.5">
        <p className="text-[13px] font-medium text-fg-subtle">{dict.margin.receiptHeading}</p>
        <p className="text-[13px] leading-[1.65] text-fg-muted">{dict.margin.receiptEmpty}</p>
      </div>
    );
  }

  const kindLabel =
    receipt.evidence.kind === 'source-file'
      ? dict.evidenceKinds.sourceFile
      : dict.evidenceKinds[receipt.evidence.kind];
  const source = evidenceSourceText(receipt.evidence);

  return (
    <div
      aria-live="polite"
      className={
        compact
          ? 'mt-3 space-y-2 rounded-[8px] border border-line bg-surface p-3 text-[13px]'
          : 'space-y-2.5 rounded-[8px] border border-line bg-surface p-3.5 text-[13px]'
      }
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2">
        <span className="font-medium text-fg-subtle">{dict.margin.receiptHeading}</span>
        <span className="font-medium text-accent-text">{kindLabel}</span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="num text-base font-semibold text-fg">
          <bdi dir="ltr">{receipt.display}</bdi>
        </span>
        <span className="text-fg-muted">{t(receipt.label)}</span>
      </div>

      {receipt.detail ? (
        <p className="leading-[1.6] text-fg-muted text-pretty">
          <RichText text={t(receipt.detail)} />
        </p>
      ) : null}

      {source.quote ? (
        <p className="border-s-2 border-accent/60 ps-2.5 leading-[1.55] text-fg-subtle">
          <bdi dir="ltr">{source.quote.replace(/`/g, '')}</bdi>
        </p>
      ) : null}

      <p className="pt-0.5 text-[13px] text-fg-subtle">
        <span className="me-1.5 font-medium text-fg-muted">
          {receipt.evidence.kind === 'derived' ? dict.margin.formulaLabel : dict.margin.sourceLabel}:
        </span>
        <span className="num break-all text-xs">
          <bdi dir="ltr">{source.label}</bdi>
        </span>
      </p>
    </div>
  );
}
