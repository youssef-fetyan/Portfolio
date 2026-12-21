'use client';

import { RotateCcw } from 'lucide-react';
import { useDict, useT } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { BiDimension, FilterState } from '@/types/bi';

export interface FilterBarProps {
  readonly dimensions: readonly BiDimension[];
  readonly filters: FilterState;
  readonly isModified: boolean;
  readonly onChange: (dimKey: string, next: readonly string[]) => void;
  readonly onReset: () => void;
}

export function FilterBar({
  dimensions,
  filters,
  isModified,
  onChange,
  onReset,
}: FilterBarProps) {
  const dict = useDict();
  const t = useT();

  if (dimensions.length === 0) return null;

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line bg-surface-2/50 px-4 py-3.5">
      <div className="flex flex-wrap items-end gap-4">
        {dimensions.map((dim) => {
          const selected = filters[dim.key] ?? [];

          if (dim.control === 'select') {
            const currentVal = selected[0] ?? '';
            return (
              <label key={dim.key} className="flex flex-col gap-1 text-xs">
                <span className="font-medium text-fg-subtle">{t(dim.label)}</span>
                <select
                  value={currentVal}
                  onChange={(e) => onChange(dim.key, e.target.value ? [e.target.value] : [])}
                  className="min-h-[44px] cursor-pointer rounded-[6px] border border-line bg-surface px-2.5 text-xs text-fg focus-visible:outline-2 focus-visible:outline-accent sm:min-h-[34px]"
                >
                  <option value="">{dict.bi.scopeAll}</option>
                  {dim.options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          return (
            <div key={dim.key} className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-fg-subtle">{t(dim.label)}</span>
              <div
                role="group"
                aria-label={t(dim.label)}
                className="inline-flex flex-wrap items-center gap-1 rounded-[6px] border border-line bg-surface p-0.5"
              >
                {dim.control === 'multiselect' ? (
                  <button
                    type="button"
                    aria-pressed={selected.length === 0}
                    onClick={() => onChange(dim.key, [])}
                    className={cn(
                      'min-h-[44px] cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors sm:min-h-[30px]',
                      selected.length === 0 ? 'bg-cta text-cta-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {dict.bi.scopeAll}
                  </button>
                ) : null}

                {dim.options.map((opt) => {
                  const active = selected.includes(opt.id);
                  const handleToggle = () => {
                    if (dim.control === 'segmented') {
                      onChange(dim.key, [opt.id]);
                      return;
                    }
                    const next = active
                      ? selected.filter((v) => v !== opt.id)
                      : [...selected, opt.id];
                    onChange(dim.key, next);
                  };

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={handleToggle}
                      className={cn(
                        'min-h-[44px] cursor-pointer rounded-[4px] px-2.5 text-xs font-medium transition-colors sm:min-h-[30px]',
                        active ? 'bg-cta text-cta-fg' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {t(opt.label)}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {isModified ? (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-line-strong px-3 text-xs font-medium text-fg-muted transition-colors hover:border-accent hover:text-accent-text sm:min-h-[34px]"
        >
          <RotateCcw size={13} strokeWidth={1.6} aria-hidden="true" />
          <span>{dict.bi.resetFilters}</span>
        </button>
      ) : null}
    </div>
  );
}
