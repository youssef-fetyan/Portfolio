import type { LocalizedString } from '@/types/app';
import type {
  Principal,
  PrivilegeGrant,
  RegisterInput,
  RegisterOutcome,
  SeedItem,
} from '@/types/oracle';

export type GuardCode = -20002 | -20003 | -20004 | -20001;

export type GuardStepStatus = 'passed' | 'failed' | 'skipped';

export interface GuardStepResult {
  readonly id: string;
  readonly code: GuardCode | 'LOCK_INSERT_UPDATE';
  readonly label: LocalizedString;
  readonly status: GuardStepStatus;
  readonly detail: LocalizedString;
}

export interface RegisterSimulationTrace {
  readonly outcome: RegisterOutcome;
  readonly previousStock: number | null;
  readonly steps: readonly GuardStepResult[];
}

/**
 * Pure deterministic simulator matching the EXACT guard order in
 * `database/03_program_units/02_register_shipment.sql`:
 *   1. `p_quantity IS NULL OR p_quantity <= 0` -> `-20002`
 *   2. `SELECT UnitCost, IsDiscontinued ... FROM Items WHERE ItemID = p_item_id FOR UPDATE`
 *      -> `NO_DATA_FOUND` -> `-20003`
 *   3. `SELECT 1 ... FROM Suppliers WHERE SupplierID = p_supplier_id`
 *      -> `NO_DATA_FOUND` -> `-20004`
 *   4. `IF v_discontinued = 1` -> `-20001`
 *   5. `INSERT INTO Shipments` (triggers `TRG_SHIPMENTS_AUDIT` `'INSERT'`) + `UPDATE Items.StockQuantity`
 */
export function simulateRegisterShipment(
  input: RegisterInput,
  seedItems: readonly SeedItem[],
  seedSupplierIds: readonly number[],
): RegisterSimulationTrace {
  const steps: GuardStepResult[] = [];

  // Guard 1: Quantity > 0 (-20002)
  if (!Number.isFinite(input.quantity) || input.quantity <= 0) {
    const message: LocalizedString = {
      en: 'ORA-20002: Quantity must be greater than zero.',
      ar: 'ORA-20002: يجب أن تكون الكمية أكبر من الصفر.',
    };
    steps.push(
      {
        id: 'guard-qty',
        code: -20002,
        label: { en: 'Check p_quantity > 0', ar: 'فحص p_quantity > 0' },
        status: 'failed',
        detail: message,
      },
      {
        id: 'guard-item',
        code: -20003,
        label: { en: 'SELECT ... FROM Items FOR UPDATE', ar: 'قفل صف Items عبر FOR UPDATE' },
        status: 'skipped',
        detail: { en: 'Aborted before acquiring row lock.', ar: 'توقف التنفيذ قبل حجز قفل الصف.' },
      },
      {
        id: 'guard-supplier',
        code: -20004,
        label: { en: 'Verify SupplierID exists', ar: 'التحقق من وجود SupplierID' },
        status: 'skipped',
        detail: { en: 'Not reached.', ar: 'لم يُنفَّذ.' },
      },
      {
        id: 'guard-discontinued',
        code: -20001,
        label: { en: 'Check IsDiscontinued = 0', ar: 'فحص IsDiscontinued = 0' },
        status: 'skipped',
        detail: { en: 'Not reached.', ar: 'لم يُنفَّذ.' },
      },
      {
        id: 'guard-dml',
        code: 'LOCK_INSERT_UPDATE',
        label: { en: 'INSERT Shipments + TRG_SHIPMENTS_AUDIT + UPDATE Stock', ar: 'إدراج Shipments + مشغّل التدقيق + تحديث المخزون' },
        status: 'skipped',
        detail: { en: 'No DML executed.', ar: 'لم تُنفَّذ أي تعديلات.' },
      },
    );
    return {
      outcome: { ok: false, code: -20002, message },
      previousStock: null,
      steps,
    };
  }

  steps.push({
    id: 'guard-qty',
    code: -20002,
    label: { en: 'Check p_quantity > 0', ar: 'فحص p_quantity > 0' },
    status: 'passed',
    detail: {
      en: `Quantity \`${input.quantity}\` is valid.`,
      ar: `الكمية \`${input.quantity}\` صالحة.`,
    },
  });

  // Guard 2: Item exists + SELECT ... FOR UPDATE (-20003)
  const item = seedItems.find((i) => i.itemId === input.itemId);
  if (!item) {
    const message: LocalizedString = {
      en: 'ORA-20003: Item does not exist.',
      ar: 'ORA-20003: الصنف غير موجود في جدول Items.',
    };
    steps.push(
      {
        id: 'guard-item',
        code: -20003,
        label: { en: 'SELECT ... FROM Items FOR UPDATE', ar: 'قفل صف Items عبر FOR UPDATE' },
        status: 'failed',
        detail: message,
      },
      {
        id: 'guard-supplier',
        code: -20004,
        label: { en: 'Verify SupplierID exists', ar: 'التحقق من وجود SupplierID' },
        status: 'skipped',
        detail: { en: 'Not reached.', ar: 'لم يُنفَّذ.' },
      },
      {
        id: 'guard-discontinued',
        code: -20001,
        label: { en: 'Check IsDiscontinued = 0', ar: 'فحص IsDiscontinued = 0' },
        status: 'skipped',
        detail: { en: 'Not reached.', ar: 'لم يُنفَّذ.' },
      },
      {
        id: 'guard-dml',
        code: 'LOCK_INSERT_UPDATE',
        label: { en: 'INSERT Shipments + TRG_SHIPMENTS_AUDIT + UPDATE Stock', ar: 'إدراج Shipments + مشغّل التدقيق + تحديث المخزون' },
        status: 'skipped',
        detail: { en: 'No DML executed.', ar: 'لم تُنفَّذ أي تعديلات.' },
      },
    );
    return {
      outcome: { ok: false, code: -20003, message },
      previousStock: null,
      steps,
    };
  }

  steps.push({
    id: 'guard-item',
    code: -20003,
    label: { en: 'SELECT ... FROM Items FOR UPDATE', ar: 'قفل صف Items عبر FOR UPDATE' },
    status: 'passed',
    detail: {
      en: `Row lock acquired on \`Items#${item.itemId}\` (stock \`${item.stockQuantity}\`).`,
      ar: `تم حجز قفل صف على \`Items#${item.itemId}\` (المخزون الحالي \`${item.stockQuantity}\`).`,
    },
  });

  // Guard 3: Supplier exists (-20004)
  if (!seedSupplierIds.includes(input.supplierId)) {
    const message: LocalizedString = {
      en: 'ORA-20004: Supplier does not exist.',
      ar: 'ORA-20004: المورّد غير موجود في جدول Suppliers.',
    };
    steps.push(
      {
        id: 'guard-supplier',
        code: -20004,
        label: { en: 'Verify SupplierID exists', ar: 'التحقق من وجود SupplierID' },
        status: 'failed',
        detail: message,
      },
      {
        id: 'guard-discontinued',
        code: -20001,
        label: { en: 'Check IsDiscontinued = 0', ar: 'فحص IsDiscontinued = 0' },
        status: 'skipped',
        detail: { en: 'Not reached.', ar: 'لم يُنفَّذ.' },
      },
      {
        id: 'guard-dml',
        code: 'LOCK_INSERT_UPDATE',
        label: { en: 'INSERT Shipments + TRG_SHIPMENTS_AUDIT + UPDATE Stock', ar: 'إدراج Shipments + مشغّل التدقيق + تحديث المخزون' },
        status: 'skipped',
        detail: { en: 'No DML executed; row lock released on rollback.', ar: 'لم تُنفَّذ تعديلات؛ يُحرَّر القفل عند التراجع.' },
      },
    );
    return {
      outcome: { ok: false, code: -20004, message },
      previousStock: item.stockQuantity,
      steps,
    };
  }

  steps.push({
    id: 'guard-supplier',
    code: -20004,
    label: { en: 'Verify SupplierID exists', ar: 'التحقق من وجود SupplierID' },
    status: 'passed',
    detail: {
      en: `Supplier \`#${input.supplierId}\` verified.`,
      ar: `تم التحقق من المورّد \`#${input.supplierId}\`.`,
    },
  });

  // Guard 4: Not discontinued (-20001)
  if (item.isDiscontinued === 1) {
    const message: LocalizedString = {
      en: 'ORA-20001: Discontinued items cannot receive new shipments.',
      ar: 'ORA-20001: لا يمكن تسجيل شحنات جديدة للأصناف المتوقّفة.',
    };
    steps.push(
      {
        id: 'guard-discontinued',
        code: -20001,
        label: { en: 'Check IsDiscontinued = 0', ar: 'فحص IsDiscontinued = 0' },
        status: 'failed',
        detail: message,
      },
      {
        id: 'guard-dml',
        code: 'LOCK_INSERT_UPDATE',
        label: { en: 'INSERT Shipments + TRG_SHIPMENTS_AUDIT + UPDATE Stock', ar: 'إدراج Shipments + مشغّل التدقيق + تحديث المخزون' },
        status: 'skipped',
        detail: { en: 'Blocked by business rule; no stock change.', ar: 'موقوف بقاعدة العمل؛ لا تغيير في المخزون.' },
      },
    );
    return {
      outcome: { ok: false, code: -20001, message },
      previousStock: item.stockQuantity,
      steps,
    };
  }

  const newStock = item.stockQuantity + input.quantity;
  steps.push(
    {
      id: 'guard-discontinued',
      code: -20001,
      label: { en: 'Check IsDiscontinued = 0', ar: 'فحص IsDiscontinued = 0' },
      status: 'passed',
      detail: {
        en: '`IsDiscontinued = 0` (active SKU).',
        ar: '`IsDiscontinued = 0` (صنف نشط).',
      },
    },
    {
      id: 'guard-dml',
      code: 'LOCK_INSERT_UPDATE',
      label: { en: 'INSERT Shipments + TRG_SHIPMENTS_AUDIT + UPDATE Stock', ar: 'إدراج Shipments + مشغّل التدقيق + تحديث المخزون' },
      status: 'passed',
      detail: {
        en: `Inserted shipment, logged \`INSERT\` in \`Shipments_LOG\`, updated stock \`${item.stockQuantity} -> ${newStock}\`.`,
        ar: `أُدرجت الشحنة وسُجّل \`INSERT\` في \`Shipments_LOG\`، وتحدّث الرصيد \`${item.stockQuantity} -> ${newStock}\`.`,
      },
    },
  );

  return {
    outcome: { ok: true, newStock, logRow: 'INSERT' },
    previousStock: item.stockQuantity,
    steps,
  };
}

/**
 * Returns the ordered delegation chain of principals leading to a target grantee.
 */
export function traceGrantChain(
  grants: readonly PrivilegeGrant[],
  principal: Principal,
): readonly Principal[] {
  const visited = new Set<Principal>([principal]);
  const queue: Principal[] = [principal];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;
    for (const grant of grants) {
      if (grant.grantee === current && !visited.has(grant.grantor)) {
        visited.add(grant.grantor);
        queue.push(grant.grantor);
      }
    }
  }

  const hierarchy: readonly Principal[] = ['DBA', 'MANAGER_ROLE', 'MANAGER_USER', 'USER1', 'USER2'];
  return hierarchy.filter((p) => visited.has(p));
}
