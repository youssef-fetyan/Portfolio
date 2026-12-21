'use client';

import { useRef, useState } from 'react';
import { useApp, useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { ConcurrencyLabConfig } from '@/types/oracle';
import { DeadlockStepper } from './DeadlockStepper';
import { RbacMatrix } from './RbacMatrix';
import { RegisterShipmentSim } from './RegisterShipmentSim';

export interface ConcurrencyLabExplorerProps {
  readonly lab: ConcurrencyLabConfig;
}

const TAB_IDS = ['deadlock', 'simulator', 'rbac'] as const;
type OracleTabId = (typeof TAB_IDS)[number];

export default function ConcurrencyLabExplorer({ lab }: ConcurrencyLabExplorerProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const [activeTab, setActiveTab] = useState<OracleTabId>('deadlock');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isRtl = prefs.dir === 'rtl';

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const isNext = (isRtl && event.key === 'ArrowLeft') || (!isRtl && event.key === 'ArrowRight');
    const isPrev = (isRtl && event.key === 'ArrowRight') || (!isRtl && event.key === 'ArrowLeft');
    let nextIdx: number | null = null;
    if (isNext) nextIdx = (idx + 1) % TAB_IDS.length;
    else if (isPrev) nextIdx = (idx - 1 + TAB_IDS.length) % TAB_IDS.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = TAB_IDS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = TAB_IDS[nextIdx];
      if (target) {
        setActiveTab(target);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
      <div
        role="tablist"
        aria-label={dict.chapter.explorerHeading}
        className="flex flex-wrap gap-1.5 border-b border-line bg-surface-2/60 p-2"
      >
        {TAB_IDS.map((tabId, idx) => {
          const selected = activeTab === tabId;
          return (
            <button
              key={tabId}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`oracle-tab-${tabId}`}
              aria-selected={selected}
              aria-controls={`oracle-panel-${tabId}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tabId)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                'min-h-[44px] cursor-pointer rounded-[6px] border px-3.5 text-xs font-medium sm:min-h-[34px]',
                selected
                  ? 'border-cta bg-cta font-semibold text-cta-fg'
                  : 'border-line bg-surface text-fg-muted hover:border-line-strong hover:text-fg',
              )}
            >
              {dict.oracle.tabs[tabId]}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`oracle-panel-${activeTab}`}
        aria-labelledby={`oracle-tab-${activeTab}`}
        className="p-4 sm:p-5"
      >
        {activeTab === 'deadlock' ? (
          <DeadlockStepper deadlock={lab.deadlock} blocking={lab.blocking} />
        ) : activeTab === 'simulator' ? (
          <RegisterShipmentSim
            seedItems={lab.seedItems}
            seedSupplierIds={lab.seedSupplierIds}
            sqlCode={lab.snippets.registerShipment?.code}
          />
        ) : (
          <RbacMatrix grants={lab.grants} sqlCode={lab.snippets.rbacGrants?.code} />
        )}
      </div>
    </div>
  );
}
