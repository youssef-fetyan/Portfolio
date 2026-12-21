'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, CheckCircle2, CircleMinus, Code2, XCircle } from 'lucide-react';
import { useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { simulateRegisterShipment } from '@/lib/oracle-sim';
import { RichText } from '@/components/primitives/RichText';
import { SqlBlock } from '@/components/explorers/SqlBlock';
import type { SeedItem } from '@/types/oracle';

export interface RegisterShipmentSimProps {
  readonly seedItems: readonly SeedItem[];
  readonly seedSupplierIds: readonly number[];
  readonly sqlCode: string | undefined;
}

const ITEM_NAMES: Readonly<Record<number, string>> = {
  100: 'Laptop Stand',
  101: 'Wireless Mouse',
  102: 'USB-C Hub',
  103: 'Notebook A5',
  104: 'Desk Lamp Classic',
  105: 'Legacy Keyboard',
};

const SUPPLIER_NAMES: Readonly<Record<number, string>> = {
  100: 'Nile Office Supplies',
  101: 'Delta Tech Trading',
  102: 'Cairo Wholesale',
  103: 'Alexandria Imports',
  104: 'Smart Goods Co',
};

export function RegisterShipmentSim({
  seedItems,
  seedSupplierIds,
  sqlCode,
}: RegisterShipmentSimProps) {
  const dict = useDict();
  const t = useT();
  const [itemId, setItemId] = useState<number>(100);
  const [supplierId, setSupplierId] = useState<number>(101);
  const [quantity, setQuantity] = useState<number>(10);
  const [showSql, setShowSql] = useState(false);

  const trace = useMemo(
    () => simulateRegisterShipment({ itemId, supplierId, quantity }, seedItems, seedSupplierIds),
    [itemId, quantity, seedItems, seedSupplierIds, supplierId],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-[8px] border border-line bg-surface-2/40 p-4 sm:grid-cols-2 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1.05fr)_auto]">
        <label className="flex min-w-0 flex-col gap-1.5 text-xs">
          <span className="font-medium text-fg-subtle">{dict.oracle.simItemLabel}</span>
          <select
            value={itemId}
            onChange={(e) => setItemId(Number(e.target.value))}
            className="h-11 w-full cursor-pointer truncate whitespace-nowrap rounded-[6px] border border-line bg-surface px-2.5 text-xs text-fg sm:h-9"
          >
            {seedItems.map((item) => (
              <option key={item.itemId} value={item.itemId}>
                {item.itemId} — {ITEM_NAMES[item.itemId] ?? `${dict.oracle.simItemFallbackPrefix}${item.itemId}`} ({dict.oracle.simStockLabel} {item.stockQuantity}
                {item.isDiscontinued === 1 ? `, ${dict.oracle.simDiscontinuedTag}` : ''})
              </option>
            ))}
            <option value={999}>{dict.oracle.simNonExistentItem}</option>
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1.5 text-xs">
          <span className="font-medium text-fg-subtle">{dict.oracle.simSupplierLabel}</span>
          <select
            value={supplierId}
            onChange={(e) => setSupplierId(Number(e.target.value))}
            className="h-11 w-full cursor-pointer truncate whitespace-nowrap rounded-[6px] border border-line bg-surface px-2.5 text-xs text-fg sm:h-9"
          >
            {seedSupplierIds.map((sid) => (
              <option key={sid} value={sid}>
                {sid} — {SUPPLIER_NAMES[sid] ?? `${dict.oracle.simSupplierFallbackPrefix}${sid}`}
              </option>
            ))}
            <option value={999}>{dict.oracle.simNonExistentSupplier}</option>
          </select>
        </label>

        <div className="flex flex-col gap-1.5 text-xs sm:col-span-2 md:col-span-1">
          <label htmlFor="sim-quantity-input" className="font-medium text-fg-subtle">
            {dict.oracle.simQuantityLabel}
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              id="sim-quantity-input"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="num h-11 w-16 rounded-[6px] border border-line bg-surface px-2 text-xs text-fg sm:h-9"
            />
            {([0, 5, 10, 25] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuantity(preset)}
                className={cn(
                  'num h-11 min-w-[44px] cursor-pointer rounded-[5px] border px-2 text-xs font-medium sm:h-9 sm:min-w-0',
                  quantity === preset
                    ? 'border-cta bg-cta font-semibold text-cta-fg'
                    : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg',
                )}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Outcome Banner */}
      <div
        aria-live="polite"
        className={cn(
          'rounded-[8px] border px-4 py-3 text-xs',
          trace.outcome.ok
            ? 'border-accent/70 bg-accent-soft text-fg'
            : 'border-danger/70 bg-danger-soft text-fg',
        )}
      >
        {trace.outcome.ok ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-accent-text">{dict.oracle.simSuccessHeading}</span>
            <div className="flex flex-wrap items-center gap-4 text-fg-muted">
              <span>
                {dict.oracle.simStockUpdateLabel}:{' '}
                <span className="num font-semibold text-fg">
                  <bdi dir="ltr">
                    {trace.previousStock} → {trace.outcome.newStock}
                  </bdi>
                </span>
              </span>
              <span>
                {dict.oracle.simAuditLogHeading}:{' '}
                <span className="num font-semibold text-accent-text">
                  <bdi dir="ltr">{trace.outcome.logRow}</bdi>
                </span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold text-danger">{dict.oracle.simErrorHeading}</span>
            <span className="font-medium text-danger">
              <RichText text={t(trace.outcome.message)} />
            </span>
          </div>
        )}
      </div>

      {/* Deterministic guard flow matching 02_register_shipment.sql */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-fg-subtle">{dict.oracle.simGuardFlowHeading}</p>
        <ol className="divide-y divide-line rounded-[8px] border border-line bg-surface">
          {trace.steps.map((step, idx) => (
            <li key={step.id} className="flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                {step.status === 'passed' ? (
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
                ) : step.status === 'failed' ? (
                  <XCircle size={15} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
                ) : (
                  <CircleMinus size={15} className="mt-0.5 shrink-0 text-fg-subtle" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <p className="font-medium text-fg">
                    <span className="num me-1.5 text-fg-subtle">
                      <bdi dir="ltr">0{idx + 1}</bdi>
                    </span>
                    {t(step.label)}
                  </p>
                  <p className="text-fg-muted">
                    <RichText text={t(step.detail)} />
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  'num shrink-0 font-semibold',
                  step.status === 'passed'
                    ? 'text-accent-text'
                    : step.status === 'failed'
                      ? 'text-danger'
                      : 'text-fg-subtle',
                )}
              >
                {step.status === 'passed'
                  ? dict.oracle.simPassed
                  : step.status === 'failed'
                    ? String(step.code)
                    : dict.oracle.simSkipped}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {sqlCode ? (
          <button
            type="button"
            aria-expanded={showSql}
            onClick={() => setShowSql((p) => !p)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line bg-surface-2 px-3 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:min-h-[34px]"
          >
            <Code2 size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>{showSql ? dict.oracle.simHideSql : dict.oracle.simViewSql}</span>
          </button>
        ) : null}

        <a
          href="#specimen-gallery"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-accent-text underline decoration-accent/50 underline-offset-4 hover:text-fg sm:min-h-[34px]"
        >
          <span>{dict.oracle.simProofLink}</span>
          <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      {sqlCode && showSql ? <SqlBlock code={sqlCode} language="sql" /> : null}
    </div>
  );
}
