'use client';

import { useState } from 'react';
import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { BiFactRow } from '@/types/bi';

export interface ReconciliationBarProps {
  readonly rows: readonly BiFactRow[];
  readonly measure: string;
}

export function ReconciliationBar({ rows, measure }: ReconciliationBarProps) {
  const dict = useDict();
  const [activeBucket, setActiveBucket] = useState<string | null>(null);

  const validRows = rows.filter((r) => r.dims.stage === 'valid');
  const rejectedRows = rows.filter((r) => r.dims.stage === 'rejected');

  const validSum = validRows.reduce((acc, r) => acc + (r.measures[measure] ?? 0), 0);
  const rejectedSum = rejectedRows.reduce((acc, r) => acc + (r.measures[measure] ?? 0), 0);
  const grandTotal = validSum + rejectedSum;

  const validPct = grandTotal > 0 ? (validSum / grandTotal) * 100 : 0;
  const rejectedPct = grandTotal > 0 ? (rejectedSum / grandTotal) * 100 : 0;

  const activeRow = activeBucket
    ? rows.find((r) => (r.dims.bucket ?? r.dims.reason) === activeBucket)
    : undefined;
  const activeCount = activeRow ? (activeRow.measures[measure] ?? 0) : 0;
  const activeIsReject = activeRow?.dims.stage === 'rejected';
  const activeShareOfStaged = grandTotal > 0 ? (activeCount / grandTotal) * 100 : 0;
  const activeShareOfRejects = rejectedSum > 0 ? (activeCount / rejectedSum) * 100 : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="num font-semibold text-fg">
          <bdi dir="ltr">
            {validSum.toLocaleString('en-US')} + {rejectedSum.toLocaleString('en-US')} ={' '}
            {grandTotal.toLocaleString('en-US')}
          </bdi>
        </span>
        <span className="font-medium text-accent-text">{dict.bi.zeroSilentDrops}</span>
      </div>

      {/* Proportional bar — semantic Brass (valid) + Carnelian (rejected) */}
      <div
        role="img"
        aria-label={`${validSum.toLocaleString('en-US')} ${dict.bi.validLabel} (${validPct.toFixed(2)}%) + ${rejectedSum.toLocaleString('en-US')} ${dict.bi.rejectedLabel} (${rejectedPct.toFixed(2)}%) = ${grandTotal.toLocaleString('en-US')}`}
        className="flex h-4 w-full overflow-hidden rounded-[4px] border border-line bg-surface-2"
      >
        <div
          style={{ width: `${validPct}%` }}
          className={cn(
            'h-full bg-accent transition-opacity',
            activeRow && activeIsReject && 'opacity-40',
          )}
        />
        <div
          style={{ width: `${Math.max(rejectedPct, 2.5)}%` }}
          className={cn(
            'h-full bg-danger transition-opacity',
            activeRow && !activeIsReject && 'opacity-40',
          )}
        />
      </div>

      {activeRow ? (
        <div
          aria-live="polite"
          className={cn(
            'flex flex-wrap items-baseline justify-between gap-2 rounded-[6px] border px-3 py-2 text-xs',
            activeIsReject
              ? 'border-danger/70 bg-danger-soft text-fg'
              : 'border-accent/70 bg-accent-soft text-fg',
          )}
        >
          <span className={cn('num font-semibold', activeIsReject ? 'text-danger' : 'text-accent-text')}>
            <bdi dir="ltr">{activeBucket}</bdi>
          </span>
          <span className="text-fg-muted">
            <span className="num font-semibold text-fg">
              <bdi dir="ltr">{activeCount.toLocaleString('en-US')}</bdi>
            </span>{' '}
            (<span className="num"><bdi dir="ltr">{activeShareOfStaged.toFixed(2)}%</bdi></span>{' '}
            {dict.bi.shareOfStaged}
            {activeIsReject ? (
              <>
                {' · '}
                <span className="num"><bdi dir="ltr">{activeShareOfRejects.toFixed(2)}%</bdi></span>{' '}
                {dict.bi.shareOfRejects}
              </>
            ) : null}
            )
          </span>
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((row) => {
          const bucket = row.dims.bucket ?? row.dims.reason ?? 'bucket';
          const count = row.measures[measure] ?? 0;
          const isReject = row.dims.stage === 'rejected';
          const share = grandTotal > 0 ? (count / grandTotal) * 100 : 0;
          const selected = activeBucket === bucket;

          return (
            <button
              key={bucket}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveBucket((prev) => (prev === bucket ? null : bucket))}
              className={cn(
                'flex min-h-[44px] cursor-pointer flex-col items-start justify-between gap-1 rounded-[6px] border px-3 py-2 text-start transition-colors',
                selected
                  ? isReject
                    ? 'border-danger bg-danger-soft'
                    : 'border-accent bg-surface-2'
                  : 'border-line bg-surface hover:border-line-strong',
              )}
            >
              <span
                className={cn(
                  'num text-xs font-medium',
                  isReject && count > 0
                    ? 'text-danger'
                    : isReject
                      ? 'text-fg-subtle'
                      : 'text-accent-text',
                )}
              >
                <bdi dir="ltr">{bucket}</bdi>
              </span>
              <div className="flex w-full items-baseline justify-between gap-2">
                <span className="num text-sm font-semibold text-fg">
                  <bdi dir="ltr">{count.toLocaleString('en-US')}</bdi>
                </span>
                <span className="num text-xs text-fg-subtle">
                  <bdi dir="ltr">{share.toFixed(2)}%</bdi>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
