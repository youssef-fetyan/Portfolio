'use client';

import { useDict } from '@/context/hooks';
import type { EndpointGroup } from '@/types/bi';

export interface EndpointListProps {
  readonly groups: readonly EndpointGroup[];
}

export function EndpointList({ groups }: EndpointListProps) {
  const dict = useDict();

  if (groups.length === 0) return null;

  return (
    <div className="space-y-3 rounded-[8px] border border-line bg-surface-2/40 p-4">
      <h3 className="text-xs font-semibold text-fg">{dict.bi.endpointsHeading}</h3>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.tab}
            className="space-y-1.5 rounded-[6px] border border-line bg-surface px-3 py-2.5"
          >
            <p className="text-xs font-semibold text-accent-text">
              <bdi dir="ltr">{group.tab}</bdi>
            </p>
            <ul className="space-y-1">
              {group.endpoints.map((ep) => (
                <li key={ep} className="num text-xs text-fg-muted">
                  <bdi dir="ltr">GET {ep}</bdi>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
