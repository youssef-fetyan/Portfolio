import type { Project } from '@/types/content';

export const oracleConcurrencyLab = {
  slug: 'oracle-concurrency-lab',
  tier: 'spotlight',
  title: {
    en: 'Warehouse Inventory: Oracle PL/SQL & Concurrency Lab',
    ar: 'نظام مخزون المستودعات: معمل Oracle PL/SQL والتزامن',
  },
  archetype: {
    en: 'Oracle Internals · Locking & RBAC',
    ar: 'قواعد بيانات Oracle · التزامن والصلاحيات',
  },
  rank: {
    recruiter: 6,
    client: 6,
  },
  lifecycle: ['store'],
  framing: {
    recruiter: {
      question: {
        en: 'When two sessions lock inventory rows in reverse order, why does `ORA-00060` fire—and how do you keep stock atomic?',
        ar: 'عند قفل صفوف المخزون بترتيب معكوس، لماذا يقع `ORA-00060` وكيف تحفظ ذرّية الرصيد؟',
      },
      headline: {
        en: 'Row locking, reproducible ORA-00060 deadlocks, V_$SESSION diagnostics & Oracle RBAC',
        ar: 'قفل الصفوف ومحاكاة اختناق ORA-00060 ومراقبة V_$SESSION وصلاحيات Oracle',
      },
      summary: {
        en: 'Hands-on `Oracle PL/SQL` lab covering `SELECT ... FOR UPDATE` row locking, `TRG_SHIPMENTS_AUDIT` triggers, `3`-session `SYS.V_$SESSION` blocking, reproducible `ORA-00060` deadlocks, and least-privilege RBAC.',
        ar: 'تطبيق عملي على `Oracle PL/SQL` يغطي قفل الصفوف عبر `SELECT ... FOR UPDATE`، وتتبع التعديلات بـ `TRG_SHIPMENTS_AUDIT`، ومحاكاة اختناق `ORA-00060` وحجب الجلسات عبر `SYS.V_$SESSION` مع صلاحيات RBAC.',
      },
      highlights: [
        {
          en: '`REGISTER_SHIPMENT` acquires an explicit `SELECT ... FOR UPDATE` row lock on `Items` and enforces `4` custom business error codes (`-20001` to `-20004`) before mutating `StockQuantity`.',
          ar: 'إجراء `REGISTER_SHIPMENT` يحجز قفل صف `SELECT ... FOR UPDATE` ويفرض `4` رموز خطأ مخصصة (`-20001` إلى `-20004`) قبل تحديث المخزون.',
        },
        {
          en: 'Reproducible `2`-session inverse-lock-order `ORA-00060` deadlock lab (`USER1`: `Shipments → Items` vs. `USER2`: `Items → Shipments`) + `3`-session `SYS.V_$SESSION` blocking monitor.',
          ar: 'معمل استنساخ اختناق `ORA-00060` بين جلستين بترتيب قفل معكوس مع مراقبة حجب الجلسات عبر `SYS.V_$SESSION`.',
        },
        {
          en: 'Least-privilege RBAC hierarchy (`MANAGER_ROLE`, `MANAGER_USER`, `USER1`, `USER2`) demonstrating `ADMIN OPTION` vs. `GRANT OPTION` delegation and `ACCOUNT LOCK`/`UNLOCK`.',
          ar: 'هرمية صلاحيات بأدنى امتياز (`MANAGER_ROLE` و`MANAGER_USER` و`USER1` و`USER2`) توضح الفرق العملي بين `ADMIN OPTION` و`GRANT OPTION`.',
        },
      ],
      cardMetricIds: ['oracle.testFiles', 'oracle.constraints'],
    },
    client: {
      question: {
        en: 'How do you stop simultaneous warehouse shipments from corrupting stock counts and audit logs?',
        ar: 'كيف تمنع تسجيل الشحنات المتزامن من إفساد أرصدة المخزون وسجلات التدقيق؟',
      },
      headline: {
        en: 'Relational database reliability: atomic transactions, audit trails, and role-based access control',
        ar: 'موثوقية قواعد البيانات العلائقية: معاملات ذرية وسجلات تدقيق آلية وصلاحيات محكمة',
      },
      summary: {
        en: 'Shows how database-level row locks, automatic audit triggers (`Shipments_LOG`), and role separation prevent inventory drift and unauthorized edits.',
        ar: 'يوضّح كيف تمنع أقفال الصفوف وسجلات التدقيق التلقائية وفصل الصلاحيات تلف أرصدة المخزون أو التعديل غير المصرح به.',
      },
      highlights: [
        {
          en: 'Engine-level `TRG_SHIPMENTS_AUDIT` records every `INSERT`/`UPDATE` with `SYSTIMESTAMP` automatically.',
          ar: 'مشغّل `TRG_SHIPMENTS_AUDIT` يسجل كل عملية إدراج وتعديل تلقائياً مع الطابع الزمني `SYSTIMESTAMP`.',
        },
        {
          en: '`15` named schema constraints (`PK`, `FK`, `UQ`, `CK`) and `11` automated SQL verification scripts.',
          ar: '`15` قيداً مسمّى على المخطط (`PK`, `FK`, `UQ`, `CK`) مع `11` سكربت اختبار `SQL` آلي.',
        },
        {
          en: 'Least-privilege RBAC isolates `MANAGER_USER`, schema owner `USER1`, and operator `USER2` so operational edits stay controlled.',
          ar: 'نظام صلاحيات بأدنى امتياز يفصل بين `MANAGER_USER` ومالك المخطط `USER1` والمشغّل `USER2` لحماية البيانات.',
        },
      ],
      cardMetricIds: ['oracle.constraints', 'oracle.testFiles'],
    },
  },
  metrics: [
    {
      id: 'oracle.constraints',
      label: { en: 'Named schema constraints', ar: 'قيود على المخطط' },
      display: '15',
      value: 15,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote: '4 tables, 4 sequences (`NOCACHE NOCYCLE`), 15 named constraints (`PK`, `FK`, `UQ`, `CK`)',
      },
    },
    {
      id: 'oracle.testFiles',
      label: { en: 'SQL test scripts', ar: 'ملفات اختبار SQL' },
      shortUnit: { en: 'test scripts', ar: 'ملف اختبار' },
      display: '11',
      value: 11,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote: '11 SQL test/scenario files under `tests/`',
      },
    },
    {
      id: 'oracle.errorCodes',
      label: { en: 'Custom PL/SQL error codes', ar: 'رموز خطأ PL/SQL' },
      display: '4',
      value: 4,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote: '1 stored procedure (4 custom error codes `-20001` to `-20004`)',
      },
    },
    {
      id: 'oracle.principals',
      label: { en: 'RBAC database users (1 role)', ar: 'مستخدمو قواعد بيانات RBAC (دور واحد)' },
      display: '3 users',
      value: 3,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote: '1 role (`MANAGER_ROLE`), 3 users (`MANAGER_USER`, `USER1`, `USER2`)',
      },
    },
    {
      id: 'oracle.deadlockCode',
      label: { en: 'Reproduced Oracle deadlock error', ar: 'رمز اختناق Oracle المستنسخ' },
      display: 'ORA-00060',
      format: 'raw',
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote: 'reproducible multi-session blocking and `ORA-00060` deadlock diagnostics',
      },
    },
  ],
  stack: [
    {
      label: { en: 'Database & Procedural SQL', ar: 'قاعدة البيانات وPL/SQL' },
      items: ['Oracle Database (PDB)', 'Oracle SQL & PL/SQL', 'SELECT ... FOR UPDATE', 'TRG_SHIPMENTS_AUDIT'],
    },
    {
      label: { en: 'Administration & Diagnostics', ar: 'الإدارة والتشخيص' },
      items: ['SYS.V_$SESSION Lock Monitor', 'ORA-00060 Deadlock Lab', 'RBAC (ADMIN OPTION vs GRANT OPTION)'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Pessimistic Row-Level Concurrency Control',
        ar: 'التحكم المتشائم بالتزامن على مستوى الصف',
      },
      body: {
        en: '`REGISTER_SHIPMENT` acquires an explicit `SELECT ... FOR UPDATE` lock on `Items` before validating `IsDiscontinued` and incrementing `StockQuantity`, preventing lost updates under concurrent shipments.',
        ar: 'يحصل `REGISTER_SHIPMENT` على قفل `SELECT ... FOR UPDATE` قبل التحقق من حالة الصنف وتحديث `StockQuantity` لمنع ضياع التحديثات المتزامنة.',
      },
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote:
          '`REGISTER_SHIPMENT` acquires an explicit row-level lock on `Items` before checking `IsDiscontinued` and updating `StockQuantity`, preventing lost updates under concurrent shipment registrations.',
      },
    },
    {
      title: {
        en: 'Multi-Session Blocking & ORA-00060 Deadlock Labs',
        ar: 'معامل الحجب متعدد الجلسات واختناق ORA-00060',
      },
      body: {
        en: 'Dedicated `3`-session blocking (`USER1`, `USER2`, `MANAGER_USER` querying `SYS.V_$SESSION`) and inverse-lock-order `2`-session `ORA-00060` deadlock scripts verify Oracle engine lock mechanics.',
        ar: 'سكربتات مخصصة لاختبار الحجب عبر `3` جلسات مع `SYS.V_$SESSION` واستنساخ اختناق `ORA-00060` بين جلستين بترتيب قفل معكوس.',
      },
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote:
          'Dedicated 3-session blocking (`USER1`, `USER2`, `MANAGER_USER` querying `SYS.V_$SESSION`) and inverse-lock-order 2-session `ORA-00060` deadlock reproduction scripts prove deep mastery of Oracle locking internals.',
      },
    },
    {
      title: {
        en: 'Least-Privilege RBAC & Grant Delegation',
        ar: 'صلاحيات بأدنى امتياز وتفويض المنح',
      },
      body: {
        en: 'Separates DBA, manager (`MANAGER_ROLE`), schema owner (`USER1` with `ADMIN OPTION`), and restricted operator (`USER2` with `GRANT OPTION` on `Items` and `EXECUTE` on `REGISTER_SHIPMENT`).',
        ar: 'يفصل بين مسؤول القاعدة والمدير ومالك المخطط (`USER1`) والمشغّل المقيّد (`USER2`) مع توضيح عملي لـ `ADMIN OPTION` مقابل `GRANT OPTION`.',
      },
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote:
          'Separates DBA, manager, schema owner (`USER1`), and restricted operator (`USER2`), explicitly demonstrating `WITH ADMIN OPTION` vs. `WITH GRANT OPTION` and why direct `INSERT` on `Shipments` diverges from transactional `REGISTER_SHIPMENT`.',
      },
    },
    {
      title: {
        en: 'Deterministic Engine-Level Audit Trail',
        ar: 'سجل تدقيق حتمي على مستوى المحرك',
      },
      body: {
        en: '`TRG_SHIPMENTS_AUDIT` (`AFTER INSERT OR UPDATE ON Shipments FOR EACH ROW`) logs mutations into `Shipments_LOG` with `SYSTIMESTAMP` regardless of whether DML came from `REGISTER_SHIPMENT` or direct SQL.',
        ar: 'يسجل مشغّل `TRG_SHIPMENTS_AUDIT` كل عمليات الإدراج والتعديل في `Shipments_LOG` تلقائياً سواء صدرت عبر الإجراء المخزن أو `SQL` مباشر.',
      },
      evidence: {
        kind: 'audit',
        section: 'Warehouse-Inventory-System',
        quote:
          '`TRG_SHIPMENTS_AUDIT` captures both `INSERT` and `UPDATE` mutations automatically at the engine level regardless of whether DML came from `REGISTER_SHIPMENT` or direct SQL.',
      },
    },
  ],
  explorer: {
    kind: 'concurrency-lab',
    lab: {
      deadlock: {
        sessions: [
          { id: 'S1', user: 'USER1', script: 'deadlock_session1_user1.sql' },
          { id: 'S2', user: 'USER2', script: 'deadlock_session2_user2.sql' },
        ],
        steps: [
          {
            index: 0,
            actor: 'S1',
            sql: '-- Initial state: both sessions connected; no row locks held',
            event: 'release',
            locks: { 'Shipments#1000': null, 'Items#100': null },
            waits: [],
            status: { S1: 'idle', S2: 'idle' },
            narration: {
              en: 'Initial state: `USER1` (`S1`) and `USER2` (`S2`) are connected to the Oracle PDB with no active row locks.',
              ar: 'الحالة الابتدائية: الجلستان `USER1` (`S1`) و`USER2` (`S2`) متصلتان بقاعدة `Oracle PDB` دون أي أقفال صفوف نشطة.',
            },
          },
          {
            index: 1,
            actor: 'S1',
            sql: 'UPDATE USER1.Shipments SET Quantity = Quantity + 1 WHERE ShipmentID = 1000;',
            event: 'acquire',
            locks: { 'Shipments#1000': 'S1', 'Items#100': null },
            waits: [],
            status: { S1: 'holding', S2: 'idle' },
            narration: {
              en: 'Session 1 (`USER1`) updates `Shipments#1000` and acquires an exclusive TX row lock without committing.',
              ar: 'تحدّث الجلسة 1 (`USER1`) الصف `Shipments#1000` وتحجز قفل صف حصري دون تنفيذ `COMMIT`.',
            },
          },
          {
            index: 2,
            actor: 'S2',
            sql: 'UPDATE USER1.Items SET StockQuantity = StockQuantity + 1 WHERE ItemID = 100;',
            event: 'acquire',
            locks: { 'Shipments#1000': 'S1', 'Items#100': 'S2' },
            waits: [],
            status: { S1: 'holding', S2: 'holding' },
            narration: {
              en: 'Session 2 (`USER2`) locks `Items#100` in inverse order relative to Session 1 — still no wait yet.',
              ar: 'تحجز الجلسة 2 (`USER2`) الصف `Items#100` بترتيب معكوس للجلسة 1 — لا يوجد انتظار بعد.',
            },
          },
          {
            index: 3,
            actor: 'S1',
            sql: 'UPDATE USER1.Items SET StockQuantity = StockQuantity + 1 WHERE ItemID = 100;',
            event: 'wait',
            locks: { 'Shipments#1000': 'S1', 'Items#100': 'S2' },
            waits: [{ from: 'S1', to: 'S2', on: 'Items#100' }],
            status: { S1: 'waiting', S2: 'holding' },
            narration: {
              en: 'Session 1 now requests `Items#100` and blocks waiting for Session 2 to commit or roll back.',
              ar: 'تطلب الجلسة 1 الآن قفل `Items#100` فتتوقف منتظرة الجلسة 2 لتحرير القفل.',
            },
          },
          {
            index: 4,
            actor: 'S2',
            sql: 'UPDATE USER1.Shipments SET Quantity = Quantity + 1 WHERE ShipmentID = 1000;',
            event: 'wait',
            locks: { 'Shipments#1000': 'S1', 'Items#100': 'S2' },
            waits: [
              { from: 'S1', to: 'S2', on: 'Items#100' },
              { from: 'S2', to: 'S1', on: 'Shipments#1000' },
            ],
            status: { S1: 'waiting', S2: 'waiting' },
            narration: {
              en: 'Session 2 requests `Shipments#1000`, closing the wait-for cycle (`S1 -> S2 -> S1`). Neither session can proceed.',
              ar: 'تطلب الجلسة 2 الصف `Shipments#1000` فتغلق حلقة الانتظار (`S1 -> S2 -> S1`) ولا تستطيع أي جلسة المتابعة.',
            },
          },
          {
            index: 5,
            actor: 'S1',
            sql: 'ORA-00060: deadlock detected while waiting for resource',
            event: 'deadlock-detected',
            locks: { 'Shipments#1000': 'S1', 'Items#100': 'S2' },
            waits: [
              { from: 'S1', to: 'S2', on: 'Items#100' },
              { from: 'S2', to: 'S1', on: 'Shipments#1000' },
            ],
            status: { S1: 'error', S2: 'waiting' },
            proofAssetId: 'oracle-concurrency-lab/01_deadlock_ora00060',
            narration: {
              en: 'Oracle’s deadlock detector aborts Session 1’s waiting statement with `ORA-00060`. Session 1 still holds `Shipments#1000` until it executes `ROLLBACK` or `COMMIT`.',
              ar: 'يكتشف محرك `Oracle` الحلقة ويلغي بيان الجلسة 1 بخطأ `ORA-00060`، بينما تظل محتفظة بقفل `Shipments#1000` حتى تنفّذ `ROLLBACK`.',
            },
          },
          {
            index: 6,
            actor: 'S1',
            sql: 'ROLLBACK;  -- S1 releases Shipments#1000, unblocking S2',
            event: 'release',
            locks: { 'Shipments#1000': 'S2', 'Items#100': 'S2' },
            waits: [],
            status: { S1: 'rolled-back', S2: 'holding' },
            proofAssetId: 'oracle-concurrency-lab/01_deadlock_ora00060',
            narration: {
              en: 'Session 1 runs `ROLLBACK`, releasing `Shipments#1000` so Session 2 immediately acquires both row locks and finishes its `UPDATE`.',
              ar: 'تنفّذ الجلسة 1 أمر `ROLLBACK` لتحرير `Shipments#1000` فتستلم الجلسة 2 القفل فوراً وتُتمّ التحديث.',
            },
          },
          {
            index: 7,
            actor: 'S2',
            sql: 'ROLLBACK;  -- S2 releases Items#100 and Shipments#1000',
            event: 'release',
            locks: { 'Shipments#1000': null, 'Items#100': null },
            waits: [],
            status: { S1: 'idle', S2: 'rolled-back' },
            proofAssetId: 'oracle-concurrency-lab/01_deadlock_ora00060',
            narration: {
              en: 'Session 2 runs `ROLLBACK` to restore test inventory data; all row locks are cleanly released.',
              ar: 'تنفّذ الجلسة 2 أمر `ROLLBACK` لإعادة بيانات المخزون الاختبارية؛ وتُحرَّر جميع الأقفال بالكامل.',
            },
          },
        ],
      },
      blocking: {
        sessions: [
          { id: 'S1', user: 'USER1', script: 'blocking_session1_user1.sql' },
          { id: 'S2', user: 'USER2', script: 'blocking_session2_user2.sql' },
          { id: 'S3', user: 'MANAGER_USER', script: 'blocking_session3_monitor.sql' },
        ],
        steps: [
          {
            index: 1,
            actor: 'S1',
            sql: 'UPDATE Shipments SET Quantity = Quantity + 1 WHERE ShipmentID = 1000;',
            event: 'acquire',
            locks: { 'Shipments#1000': 'S1', 'Items#100': null },
            waits: [],
            status: { S1: 'holding', S2: 'idle', S3: 'idle' },
            narration: {
              en: 'Session 1 (`USER1`) locks `Shipments#1000` and leaves the transaction open.',
              ar: 'تحجز الجلسة 1 (`USER1`) الصف `Shipments#1000` وتترك المعاملة مفتوحة.',
            },
          },
          {
            index: 2,
            actor: 'S2',
            sql: 'UPDATE USER1.Shipments SET Quantity = Quantity + 2 WHERE ShipmentID = 1000;',
            event: 'wait',
            locks: { 'Shipments#1000': 'S1', 'Items#100': null },
            waits: [{ from: 'S2', to: 'S1', on: 'Shipments#1000' }],
            status: { S1: 'holding', S2: 'waiting', S3: 'idle' },
            narration: {
              en: 'Session 2 (`USER2`) attempts to update the same row and enters `enq: TX - row lock contention`.',
              ar: 'تحاول الجلسة 2 (`USER2`) تعديل الصف نفسه فتدخل في حالة انتظار `enq: TX - row lock contention`.',
            },
          },
          {
            index: 3,
            actor: 'S3',
            sql: "SELECT USERNAME, SID, STATUS, EVENT, BLOCKING_SESSION FROM V$SESSION WHERE USERNAME IN ('USER1','USER2');",
            event: 'wait',
            locks: { 'Shipments#1000': 'S1', 'Items#100': null },
            waits: [{ from: 'S2', to: 'S1', on: 'Shipments#1000' }],
            status: { S1: 'holding', S2: 'waiting', S3: 'running' },
            proofAssetId: 'oracle-concurrency-lab/01_blocking_active',
            narration: {
              en: 'Session 3 (`MANAGER_USER`) queries `SYS.V_$SESSION` and identifies `USER1` as `BLOCKER` and `USER2` as `WAITING SESSION`.',
              ar: 'تستعلم الجلسة 3 (`MANAGER_USER`) من `SYS.V_$SESSION` فترصد `USER1` كحاجز (`BLOCKER`) و`USER2` كمنتظر (`WAITING SESSION`).',
            },
          },
          {
            index: 4,
            actor: 'S1',
            sql: 'ROLLBACK;  -- releases TX lock on Shipments#1000',
            event: 'release',
            locks: { 'Shipments#1000': 'S2', 'Items#100': null },
            waits: [],
            status: { S1: 'rolled-back', S2: 'holding', S3: 'running' },
            narration: {
              en: 'Session 1 rolls back; Oracle immediately grants the row lock on `Shipments#1000` to Session 2.',
              ar: 'تتراجع الجلسة 1 فيمنح `Oracle` فوراً قفل `Shipments#1000` للجلسة 2 لتكمل التحديث.',
            },
          },
          {
            index: 5,
            actor: 'S3',
            sql: '-- Re-query SYS.V_$SESSION: BLOCKING_SESSION is NULL for all sessions',
            event: 'release',
            locks: { 'Shipments#1000': null, 'Items#100': null },
            waits: [],
            status: { S1: 'idle', S2: 'rolled-back', S3: 'running' },
            proofAssetId: 'oracle-concurrency-lab/02_blocking_resolved',
            narration: {
              en: 'After Session 2 rolls back, `MANAGER_USER` verifies `BLOCKING_SESSION IS NULL` across all sessions.',
              ar: 'بعد تراجع الجلسة 2، تتحقق `MANAGER_USER` من أن `BLOCKING_SESSION` أصبح فارغاً في جميع الجلسات.',
            },
          },
        ],
      },
      seedItems: [
        { itemId: 100, isDiscontinued: 0, stockQuantity: 12 },
        { itemId: 101, isDiscontinued: 0, stockQuantity: 85 },
        { itemId: 102, isDiscontinued: 0, stockQuantity: 8 },
        { itemId: 103, isDiscontinued: 0, stockQuantity: 140 },
        { itemId: 104, isDiscontinued: 0, stockQuantity: 5 },
        { itemId: 105, isDiscontinued: 1, stockQuantity: 7 },
      ],
      seedSupplierIds: [100, 101, 102, 103, 104],
      grants: [
        { grantee: 'MANAGER_ROLE', privilege: 'CREATE SESSION, CREATE USER, ALTER USER', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
        { grantee: 'MANAGER_ROLE', privilege: 'GRANT ANY PRIVILEGE', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
        { grantee: 'MANAGER_ROLE', privilege: 'SELECT ON SYS.V_$SESSION', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
        { grantee: 'MANAGER_USER', privilege: 'MANAGER_ROLE', grantor: 'DBA', delegation: 'none', script: '01_dba_setup.sql' },
        { grantee: 'USER1', privilege: 'CREATE SESSION', grantor: 'MANAGER_USER', delegation: 'ADMIN OPTION', script: '02_manager_setup_users.sql' },
        { grantee: 'USER1', privilege: 'CREATE TABLE, SEQUENCE, VIEW, PROCEDURE, TRIGGER', grantor: 'MANAGER_USER', delegation: 'none', script: '02_manager_setup_users.sql' },
        { grantee: 'USER2', privilege: 'CREATE SESSION', grantor: 'USER1', delegation: 'none', script: '03_user1_object_grants.sql' },
        { grantee: 'USER2', privilege: 'SELECT ON Items', grantor: 'USER1', delegation: 'GRANT OPTION', script: '03_user1_object_grants.sql' },
        { grantee: 'USER2', privilege: 'UPDATE ON Items', grantor: 'USER1', delegation: 'none', script: '03_user1_object_grants.sql' },
        { grantee: 'USER2', privilege: 'SELECT ON Suppliers, Shipments_LOG, Seq_Shipments', grantor: 'USER1', delegation: 'none', script: '03_user1_object_grants.sql' },
        { grantee: 'USER2', privilege: 'SELECT, INSERT, UPDATE ON Shipments', grantor: 'USER1', delegation: 'none', script: '03_user1_object_grants.sql' },
        { grantee: 'USER2', privilege: 'EXECUTE ON REGISTER_SHIPMENT', grantor: 'USER1', delegation: 'none', script: '03_user1_object_grants.sql' },
      ],
      snippets: {
        registerShipment: {
          code: `CREATE OR REPLACE PROCEDURE REGISTER_SHIPMENT (
    p_item_id     IN Items.ItemID%TYPE,
    p_supplier_id IN Suppliers.SupplierID%TYPE,
    p_quantity    IN NUMBER
)
IS
    v_unit_cost      Items.UnitCost%TYPE;
    v_discontinued   Items.IsDiscontinued%TYPE;
    v_dummy          NUMBER;
BEGIN
    IF p_quantity IS NULL OR p_quantity <= 0 THEN
        RAISE_APPLICATION_ERROR(-20002, 'Quantity must be greater than zero.');
    END IF;

    BEGIN
        SELECT UnitCost, IsDiscontinued
          INTO v_unit_cost, v_discontinued
          FROM Items
         WHERE ItemID = p_item_id
         FOR UPDATE;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20003, 'Item does not exist.');
    END;

    BEGIN
        SELECT 1 INTO v_dummy FROM Suppliers WHERE SupplierID = p_supplier_id;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20004, 'Supplier does not exist.');
    END;

    IF v_discontinued = 1 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Discontinued items cannot receive new shipments.');
    END IF;

    INSERT INTO Shipments (ShipmentID, ItemID, SupplierID, ShipDate, Quantity, TotalCost)
    VALUES (Seq_Shipments.NEXTVAL, p_item_id, p_supplier_id, SYSDATE,
            p_quantity, p_quantity * v_unit_cost);

    UPDATE Items
       SET StockQuantity = StockQuantity + p_quantity
     WHERE ItemID = p_item_id;
END;
/`,
          evidence: {
            kind: 'source-file',
            path: 'Warehouse-Inventory-System/database/03_program_units/02_register_shipment.sql',
          },
        },
        rbacGrants: {
          code: `-- 02_manager_setup_users.sql (System privilege delegation)
GRANT CREATE SESSION TO USER1 WITH ADMIN OPTION;

-- 03_user1_object_grants.sql (Object privilege delegation)
GRANT CREATE SESSION TO USER2;
GRANT SELECT ON Items TO USER2 WITH GRANT OPTION;
GRANT SELECT ON Suppliers TO USER2;
GRANT SELECT, INSERT, UPDATE ON Shipments TO USER2;
GRANT SELECT ON Shipments_LOG TO USER2;
GRANT SELECT ON Seq_Shipments TO USER2;
GRANT EXECUTE ON REGISTER_SHIPMENT TO USER2;
GRANT UPDATE ON Items TO USER2;`,
          evidence: {
            kind: 'source-file',
            path: 'Warehouse-Inventory-System/database/06_security/03_user1_object_grants.sql',
          },
        },
      },
    },
  },
  cardVisual: 'screenshot',
  gallery: [
    {
      assetId: 'oracle-concurrency-lab/01_deadlock_ora00060',
      caption: {
        en: 'Live SQL*Plus capture of reproducible 2-session ORA-00060 deadlock detection.',
        ar: 'لقطة تنفيذ حية لاكتشاف اختناق ORA-00060 بين جلستين متزامنتين.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/deadlock/01_deadlock_ora00060.png',
      role: 'cover',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/01_blocking_active',
      caption: {
        en: '3-session blocking lab: MANAGER_USER querying SYS.V_$SESSION showing active lock wait.',
        ar: 'معمل الحجب لـ 3 جلسات: استعلام SYS.V_$SESSION يوضح الجلسة الحاجزة والمنتظرة.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/blocking/01_blocking_active.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/02_blocking_resolved',
      caption: {
        en: 'Lock blocking resolved after transaction release, verified via SYS.V_$SESSION.',
        ar: 'زوال الحجب بعد تحرير المعاملة والتحقق عبر SYS.V_$SESSION.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/blocking/02_blocking_resolved.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/01_register_shipment_test',
      caption: {
        en: 'Positive and negative test cases for `REGISTER_SHIPMENT` (`-20001` through `-20004`).',
        ar: 'اختبارات النجاح والرفض لإجراء `REGISTER_SHIPMENT` ورموز الخطأ `-20001` إلى `-20004`.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/procedures/01_register_shipment_test.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/01_trigger_and_log_output',
      caption: {
        en: 'TRG_SHIPMENTS_AUDIT automatic INSERT/UPDATE audit capture in Shipments_LOG.',
        ar: 'تسجيل مشغّل TRG_SHIPMENTS_AUDIT التلقائي لعمليات الإدراج والتعديل في Shipments_LOG.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/triggers/01_trigger_and_log_output.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/03_user2_grant_option',
      caption: {
        en: 'USER2 object privilege delegation verification (SELECT ON Items WITH GRANT OPTION).',
        ar: 'التحقق من تفويض صلاحية SELECT ON Items WITH GRANT OPTION للمستخدم USER2.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/users_and_privileges/03_user2_grant_option.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
    {
      assetId: 'oracle-concurrency-lab/02_user1_privileges_made',
      caption: {
        en: 'USER1 schema owner privileges with CREATE SESSION WITH ADMIN OPTION.',
        ar: 'صلاحيات مالك المخطط USER1 متضمنة CREATE SESSION WITH ADMIN OPTION.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/users_and_privileges/02_user1_privileges_made.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
    {
      assetId: 'oracle-concurrency-lab/01_dba_privileges',
      caption: {
        en: 'DBA provisioning of MANAGER_ROLE and MANAGER_USER with SYS.V_$SESSION access.',
        ar: 'تهيئة MANAGER_ROLE وMANAGER_USER مع صلاحية القراءة على SYS.V_$SESSION.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/users_and_privileges/01_dba_privileges.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
    {
      assetId: 'oracle-concurrency-lab/01_tables_and_sample_data',
      caption: {
        en: 'Schema tables (Items, Suppliers, Shipments, Shipments_LOG) and seeded reference records.',
        ar: 'جداول المخطط الأربعة والبيانات المرجعية الأولية.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/tables_and_data/01_tables_and_sample_data.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
    {
      assetId: 'oracle-concurrency-lab/01_views_output',
      caption: {
        en: 'Reporting views output (V_Shipments_DETAILS and V_Shipments_SUMMARY).',
        ar: 'مخرجات عروض التقارير V_Shipments_DETAILS وV_Shipments_SUMMARY.',
      },
      sourcePath: 'Warehouse-Inventory-System/screenshots/views/01_views_output.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P2',
    },
  ],
  assistantHints: {
    triggers: {
      en: ['oracle', 'pl/sql', 'plsql', 'deadlock', 'ora-00060', 'locking', 'for update', 'rbac', 'trigger', 'dba'],
      ar: ['أوراكل', 'اختناق', 'قفل', 'تزامن', 'صلاحيات', 'مشغل', 'مستودع'],
    },
  },
} as const satisfies Project;
