import { describe, expect, it } from 'vitest';
import { simulateRegisterShipment, traceGrantChain } from '@/lib/oracle-sim';
import type { PrivilegeGrant, SeedItem } from '@/types/oracle';

const SEED_ITEMS: readonly SeedItem[] = [
  { itemId: 100, isDiscontinued: 0, stockQuantity: 12 },
  { itemId: 101, isDiscontinued: 0, stockQuantity: 85 },
  { itemId: 105, isDiscontinued: 1, stockQuantity: 7 },
];

const SEED_SUPPLIERS: readonly number[] = [100, 101, 102, 103, 104];

describe('oracle-sim REGISTER_SHIPMENT simulator', () => {
  it('raises -20002 first when quantity <= 0 (even if item and supplier are invalid)', () => {
    const res = simulateRegisterShipment(
      { itemId: 999, supplierId: 999, quantity: 0 },
      SEED_ITEMS,
      SEED_SUPPLIERS,
    );
    expect(res.outcome.ok).toBe(false);
    if (!res.outcome.ok) expect(res.outcome.code).toBe(-20002);
    expect(res.steps[0]?.status).toBe('failed');
    expect(res.steps[1]?.status).toBe('skipped');
  });

  it('raises -20003 when item does not exist', () => {
    const res = simulateRegisterShipment(
      { itemId: 999, supplierId: 100, quantity: 5 },
      SEED_ITEMS,
      SEED_SUPPLIERS,
    );
    expect(res.outcome.ok).toBe(false);
    if (!res.outcome.ok) expect(res.outcome.code).toBe(-20003);
    expect(res.steps[0]?.status).toBe('passed');
    expect(res.steps[1]?.status).toBe('failed');
    expect(res.steps[2]?.status).toBe('skipped');
  });

  it('raises -20004 when supplier does not exist (checked before IsDiscontinued per 02_register_shipment.sql)', () => {
    const res = simulateRegisterShipment(
      { itemId: 105, supplierId: 999, quantity: 5 },
      SEED_ITEMS,
      SEED_SUPPLIERS,
    );
    expect(res.outcome.ok).toBe(false);
    if (!res.outcome.ok) expect(res.outcome.code).toBe(-20004);
    expect(res.steps[1]?.status).toBe('passed');
    expect(res.steps[2]?.status).toBe('failed');
    expect(res.steps[3]?.status).toBe('skipped');
  });

  it('raises -20001 when item is discontinued (ItemID 105)', () => {
    const res = simulateRegisterShipment(
      { itemId: 105, supplierId: 100, quantity: 5 },
      SEED_ITEMS,
      SEED_SUPPLIERS,
    );
    expect(res.outcome.ok).toBe(false);
    if (!res.outcome.ok) expect(res.outcome.code).toBe(-20001);
    expect(res.steps[2]?.status).toBe('passed');
    expect(res.steps[3]?.status).toBe('failed');
    expect(res.steps[4]?.status).toBe('skipped');
  });

  it('commits atomically, updates stock, and records INSERT audit log on valid inputs', () => {
    const res = simulateRegisterShipment(
      { itemId: 100, supplierId: 101, quantity: 8 },
      SEED_ITEMS,
      SEED_SUPPLIERS,
    );
    expect(res.outcome).toEqual({ ok: true, newStock: 20, logRow: 'INSERT' });
    expect(res.previousStock).toBe(12);
    expect(res.steps.every((s) => s.status === 'passed')).toBe(true);
  });

  it('traces the RBAC delegation chain from USER2 back to DBA', () => {
    const grants: readonly PrivilegeGrant[] = [
      { grantee: 'MANAGER_ROLE', privilege: 'CREATE SESSION', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
      { grantee: 'MANAGER_USER', privilege: 'MANAGER_ROLE', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
      { grantee: 'USER1', privilege: 'CREATE SESSION', grantor: 'MANAGER_USER', delegation: 'ADMIN OPTION', script: '02_manager_setup_users.sql' },
      { grantee: 'USER2', privilege: 'SELECT ON Items', grantor: 'USER1', delegation: 'GRANT OPTION', script: '03_user1_object_grants.sql' },
    ];
    expect(traceGrantChain(grants, 'USER2')).toEqual(['DBA', 'MANAGER_USER', 'USER1', 'USER2']);
    expect(traceGrantChain(grants, 'DBA')).toEqual(['DBA']);
  });
});
