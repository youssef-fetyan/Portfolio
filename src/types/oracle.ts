import type { LocalizedString } from './app';
import type { Evidence } from './content';

export type SessionId = 'S1' | 'S2' | 'S3';

export interface OracleSession {
  readonly id: SessionId;
  readonly user: 'USER1' | 'USER2' | 'MANAGER_USER';
  readonly script: string;
}

export type LockResource = 'Shipments#1000' | 'Items#100';

export type SessionStatus =
  | 'idle'
  | 'running'
  | 'holding'
  | 'waiting'
  | 'error'
  | 'rolled-back';

export interface WaitForEdge {
  readonly from: SessionId;
  readonly to: SessionId;
  readonly on: LockResource;
}

export interface DeadlockStep {
  readonly index: number;
  readonly actor: SessionId;
  readonly sql: string;
  readonly event: 'acquire' | 'wait' | 'deadlock-detected' | 'release';
  readonly locks: Readonly<Record<LockResource, SessionId | null>>;
  readonly waits: readonly WaitForEdge[];
  readonly status: Readonly<Record<'S1' | 'S2', SessionStatus>> &
    Readonly<Partial<Record<'S3', SessionStatus>>>;
  readonly narration: LocalizedString;
  readonly proofAssetId?: string;
}

export interface DeadlockScenario {
  readonly sessions: readonly OracleSession[];
  readonly steps: readonly DeadlockStep[];
}

export type RegisterOutcome =
  | { readonly ok: true; readonly newStock: number; readonly logRow: 'INSERT' }
  | {
      readonly ok: false;
      readonly code: -20001 | -20002 | -20003 | -20004;
      readonly message: LocalizedString;
    };

export interface RegisterInput {
  readonly itemId: number;
  readonly supplierId: number;
  readonly quantity: number;
}

export interface SeedItem {
  readonly itemId: number;
  readonly isDiscontinued: 0 | 1;
  readonly stockQuantity: number;
}

export type Principal = 'DBA' | 'MANAGER_ROLE' | 'MANAGER_USER' | 'USER1' | 'USER2';

export interface PrivilegeGrant {
  readonly grantee: Principal;
  readonly privilege: string;
  readonly grantor: Principal;
  readonly delegation: 'none' | 'ADMIN OPTION' | 'GRANT OPTION';
  readonly script: string;
}

export interface ConcurrencyLabConfig {
  readonly deadlock: DeadlockScenario;
  readonly blocking: DeadlockScenario;
  readonly seedItems: readonly SeedItem[];
  readonly seedSupplierIds: readonly number[];
  readonly grants: readonly PrivilegeGrant[];
  readonly snippets: Readonly<
    Record<
      string,
      {
        readonly code: string;
        readonly evidence: Extract<Evidence, { kind: 'source-file' }>;
      }
    >
  >;
}
