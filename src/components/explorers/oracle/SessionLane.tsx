'use client';

import { useDict } from '@/context/hooks';
import { cn } from '@/lib/cn';
import type { DeadlockStep, OracleSession, SessionStatus } from '@/types/oracle';

export interface SessionLaneProps {
  readonly session: OracleSession;
  readonly isActor: boolean;
  readonly isDeadlock: boolean;
  readonly status: SessionStatus;
  readonly latestSql: string | undefined;
}

function statusBadgeStyle(status: SessionStatus): string {
  switch (status) {
    case 'holding':
      return 'border-accent/70 bg-accent-soft text-accent-text';
    case 'waiting':
      return 'border-accent-2/70 bg-surface-2 text-accent-2';
    case 'error':
    case 'rolled-back':
      return 'border-danger/70 bg-danger-soft text-danger';
    case 'running':
      return 'border-line-strong bg-surface-2 text-fg';
    case 'idle':
      return 'border-line bg-surface-2 text-fg-subtle';
  }
}

export function SessionLane({
  session,
  isActor,
  isDeadlock,
  status,
  latestSql,
}: SessionLaneProps) {
  const dict = useDict();

  const statusText: Readonly<Record<SessionStatus, string>> = {
    holding: dict.oracle.lockStates.holds,
    waiting: dict.oracle.lockStates.waits,
    error: dict.oracle.lockStates.rolledBack,
    'rolled-back': dict.oracle.lockStates.rolledBack,
    running: dict.oracle.lockStates.monitoring,
    idle: dict.oracle.lockStates.idle,
  };

  return (
    <div
      className={cn(
        'rounded-[8px] border p-3.5 transition-colors',
        isActor
          ? isDeadlock
            ? 'border-danger bg-danger-soft'
            : 'border-accent bg-surface-2/60'
          : 'border-line bg-surface',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="num text-xs font-semibold text-fg">{session.id}</span>
          <span className="num text-xs font-medium text-accent-text">{session.user}</span>
          <span className="num text-xs text-fg-subtle">{session.script}</span>
        </div>
        <span
          className={cn(
            'rounded-[4px] border px-2 py-0.5 text-xs font-medium',
            statusBadgeStyle(status),
          )}
        >
          {statusText[status]}
        </span>
      </div>

      {latestSql ? (
        <pre className="num mt-2.5 overflow-x-auto rounded-[6px] border border-line bg-surface-2 px-3 py-2 text-xs text-fg-muted">
          <code>{latestSql}</code>
        </pre>
      ) : null}
    </div>
  );
}

export function resolveSessionStatus(step: DeadlockStep, sessionId: OracleSession['id']): SessionStatus {
  if (sessionId === 'S3') return step.status.S3 ?? 'idle';
  return step.status[sessionId];
}
