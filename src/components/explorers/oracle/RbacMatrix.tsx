'use client';

import { useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import { traceGrantChain } from '@/lib/oracle-sim';
import { RichText } from '@/components/primitives/RichText';
import { SqlBlock } from '@/components/explorers/SqlBlock';
import type { Principal, PrivilegeGrant } from '@/types/oracle';

export interface RbacMatrixProps {
  readonly grants: readonly PrivilegeGrant[];
  readonly sqlCode: string | undefined;
}

const PRINCIPALS: readonly Principal[] = ['MANAGER_ROLE', 'MANAGER_USER', 'USER1', 'USER2'];

export function RbacMatrix({ grants, sqlCode }: RbacMatrixProps) {
  const dict = useDict();
  const [selectedPrincipal, setSelectedPrincipal] = useState<Principal | null>('USER2');

  const activeChain = useMemo(
    () => (selectedPrincipal ? traceGrantChain(grants, selectedPrincipal) : []),
    [grants, selectedPrincipal],
  );
  const highlightedChain = useMemo(() => new Set<Principal>(activeChain), [activeChain]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-fg">{dict.oracle.rbacHeading}</h3>
        <div className="flex flex-wrap items-center gap-1.5">
          {PRINCIPALS.map((principal) => {
            const active = selectedPrincipal === principal;
            return (
              <button
                key={principal}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedPrincipal((prev) => (prev === principal ? null : principal))}
                className={cn(
                  'num min-h-[44px] cursor-pointer rounded-[5px] border px-2.5 text-xs font-medium transition-colors sm:min-h-[30px]',
                  active
                    ? 'border-accent bg-cta text-cta-fg'
                    : 'border-line bg-surface-2 text-fg-muted hover:border-line-strong hover:text-fg',
                )}
              >
                <bdi dir="ltr">{principal}</bdi>
              </button>
            );
          })}
        </div>
      </div>

      {selectedPrincipal ? (
        <div className="flex flex-col gap-1.5 rounded-[6px] border border-accent/50 bg-accent-soft px-3 py-2.5 text-xs text-fg sm:flex-row sm:items-center sm:gap-2.5">
          <span className="shrink-0 text-fg-muted">{dict.oracle.rbacHighlightChain}:</span>
          <bdi
            dir="ltr"
            className="num block overflow-x-auto whitespace-nowrap font-semibold text-accent-text"
          >
            {activeChain.join(' → ')}
          </bdi>
        </div>
      ) : null}

      <div className="grid gap-3 md:grid-cols-2">
        {PRINCIPALS.map((principal) => {
          const principalGrants = grants.filter((g) => g.grantee === principal);
          const inChain = highlightedChain.has(principal);

          return (
            <div
              key={principal}
              className={cn(
                'space-y-2.5 rounded-[8px] border p-3.5 transition-colors',
                inChain ? 'border-accent bg-surface-2/60' : 'border-line bg-surface',
              )}
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2">
                <span className="num text-xs font-semibold text-fg">
                  <bdi dir="ltr">{principal}</bdi>
                </span>
                <span className="num text-xs text-fg-subtle">
                  {dict.oracle.rbacGrantedByLabel}{' '}
                  <bdi dir="ltr">
                    {[...new Set(principalGrants.map((g) => g.grantor))].join(', ')}
                  </bdi>
                </span>
              </div>

              <ul className="space-y-1.5 text-xs">
                {principalGrants.map((grant, idx) => (
                  <li
                    key={`${grant.privilege}-${idx}`}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span className="num text-fg-muted">
                      <bdi dir="ltr">{grant.privilege}</bdi>
                    </span>
                    {grant.delegation !== 'none' ? (
                      <span className="num rounded-[4px] border border-accent/60 bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent-text">
                        <bdi dir="ltr">WITH {grant.delegation}</bdi>
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5 rounded-[8px] border border-line bg-surface-2/40 p-3.5 text-xs">
        <p className="font-semibold text-fg">
          <RichText text={dict.oracle.rbacAdminVsGrantTitle} />
        </p>
        <p className="leading-[1.7] text-fg-muted text-pretty rtl:leading-[1.85]">
          <RichText text={dict.oracle.rbacAdminVsGrantBody} />
        </p>
        <div className="pt-1">
          <a
            href="#specimen-gallery"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-accent-text underline decoration-accent/50 underline-offset-4 hover:text-fg sm:min-h-[30px]"
          >
            <span>{dict.oracle.rbacProofLink}</span>
            <ArrowDown size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>

      {sqlCode ? <SqlBlock code={sqlCode} language="sql" /> : null}
    </div>
  );
}
