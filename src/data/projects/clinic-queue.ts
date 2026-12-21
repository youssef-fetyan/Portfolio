import type { Project } from '@/types/content';

export const clinicQueue = {
  slug: 'clinic-queue',
  tier: 'featured',
  title: {
    en: 'Real-Time Outpatient Clinic & Pharmacy Queue',
    ar: 'نظام طوابير العيادات والصيدلية اللحظي',
  },
  archetype: {
    en: 'Event-Driven Streaming · NiFi & Spark',
    ar: 'بث أحداث لحظي · NiFi و Spark',
  },
  rank: {
    recruiter: 2,
    client: 4,
  },
  lifecycle: ['ingest', 'process', 'store', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'How do you keep real-time hospital queues accurate when events arrive malformed, late, or twice?',
        ar: 'كيف تحافظ على دقة طوابير المستشفى اللحظية حين تصل الأحداث تالفة أو متأخرة أو مكررة؟',
      },
      headline: {
        en: 'NiFi Groovy schema gatekeeping, Kafka DLQ, Spark stateful queues & advisory-locked SLA sweeps',
        ar: 'تحقق البيانات عبر NiFi و Kafka DLQ مع طوابير Spark ومراقبة SLA دون تعارض',
      },
      summary: {
        en: 'Routes hospital clinic and pharmacy events through REST-provisioned `Apache NiFi` into clean/DLQ `Kafka` topics, dual `Spark` streaming jobs (`3s`), and a `5.0s` `PostgreSQL 16` SLA sweeper.',
        ar: 'يمرر أحداث العيادات والصيدلية عبر `Apache NiFi` إلى قنوات `Kafka` مع عزل الأخطاء في `DLQ`، ثم وظيفتي `Spark` (كل `3s`) وفحص `SLA` دوري في `PostgreSQL 16` كل `5.0s`.',
      },
      highlights: [
        {
          en: '`deploy_flow.py` provisions the entire `10`-processor / `12`-connection NiFi canvas via REST API (zero manual XML templates), enforcing UUID, ISO-8601, enum, and PostgreSQL `VARCHAR(N)` bounds before Spark.',
          ar: 'تهيئة كاملة لتدفق `NiFi` (`10` معالجات و`12` وصلة) عبر `REST API` بالكود دون قوالب `XML` يدوية، مع فحص `UUID` و`ISO-8601` وحدود أعمدة `PostgreSQL`.',
        },
        {
          en: 'Solves the quiet-interval Kafka blind spot with a `5.0s` `BackgroundAlertSweeper` serialized against streaming micro-batches using `pg_advisory_xact_lock` (`17001` / `17002`).',
          ar: 'معالجة الفجوة الصامتة في بث `Kafka` عبر خيط `BackgroundAlertSweeper` كل `5.0s` منسّق مع الدفعات باستخدام `pg_advisory_xact_lock` (`17001` / `17002`).',
        },
        {
          en: 'Monotonic `VISIT_STATUS_RANK` / `RX_STATUS_RANK` transitions plus transient SQLSTATE retry (`40001`, `40P01`, `55P03`, `08*`, `57P*`) with exponential backoff.',
          ar: 'انتقالات حالة رتيبة (`VISIT_STATUS_RANK` و`RX_STATUS_RANK`) تمنع تراجع الحالات المكتملة مع إعادة محاولة آلية لأخطاء `PostgreSQL` المؤقتة.',
        },
      ],
      cardMetricIds: ['clinic.kafkaTopics', 'clinic.slaSweeper'],
    },
    client: {
      question: {
        en: 'How does clinic leadership spot waiting-room and pharmacy bottlenecks before SLA targets break?',
        ar: 'كيف تكتشف إدارة العيادات اختناقات الانتظار والصيدلية قبل تجاوز حدود مستوى الخدمة؟',
      },
      headline: {
        en: 'Live clinic & pharmacy command center with automated bottleneck & wait-time alerts',
        ar: 'مركز قيادة لحظي للعيادات والصيدلية مع تنبيهات تلقائية للاختناقات وأوقات الانتظار',
      },
      summary: {
        en: 'Monitors `5` hospital departments, `10` rooms, `10` doctors, and `3` pharmacy counters live, isolating bad events automatically while surfacing wait-time alerts across `5` `Streamlit` views.',
        ar: 'يتابع `5` أقسام طبية و `10` غرف كشف و `10` أطباء و `3` منافذ صيدلية لحظياً، مع عزل السجلات التالفة وعرض تنبيهات التأخير في `5` شاشات `Streamlit`.',
      },
      highlights: [
        {
          en: 'Live `5`-view Streamlit command center with configurable auto-refresh (`3s`/`5s`/`10s`/`Off`).',
          ar: 'مركز قيادة حي في `Streamlit` يضم `5` شاشات متخصصة بتحديث تلقائي قابل للتخصيص (`3s`/`5s`/`10s`/`Off`).',
        },
        {
          en: 'Automatic SLA escalation when wait exceeds `10.0s` (`CRITICAL` at `2x`), `dept_queue >= 5`, or `pharmacy_queue >= 8`, with auto-resolution once cleared.',
          ar: 'تصعيد تلقائي لتنبيهات `SLA` عند تجاوز الانتظار `10.0s` أو تكدس الطوابير مع إغلاق التنبيه آلياً عند زوال الاختناق.',
        },
        {
          en: 'Dead-Letter Queue routing guarantees malformed events never crash operational dashboards.',
          ar: 'توجيه السجلات غير الصالحة إلى `DLQ` يضمن استمرارية لوحات التشغيل دون توقف.',
        },
      ],
      cardMetricIds: ['clinic.dashboardViews', 'clinic.slaSweeper'],
    },
  },
  metrics: [
    {
      id: 'clinic.kafkaTopics',
      label: { en: 'Kafka topology', ar: 'توزيع قنوات Kafka' },
      display: '6 topics × 3 partitions',
      value: 6,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: '6 topics × 3 partitions (`clinic-events-raw`, `clinic-events-clean`, `clinic-events-dlq`',
      },
    },
    {
      id: 'clinic.slaSweeper',
      label: { en: 'Background SLA sweep', ar: 'فحص SLA الدوري' },
      display: '5.0s',
      value: 5,
      format: 'duration',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: 'background SLA sweeper `5.0s`, wait SLA `10.0s`',
      },
    },
    {
      id: 'clinic.dockerContainers',
      label: { en: 'Docker Compose containers', ar: 'حاويات Docker Compose' },
      display: '6',
      value: 6,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: '6 containers (`kafka`, `kafka-init`, `postgres`, `nifi`, `spark-clinic`, `spark-pharmacy`)',
      },
    },
    {
      id: 'clinic.sparkTrigger',
      label: { en: 'Spark micro-batch trigger', ar: 'دورة معالجة Spark المصغّرة' },
      display: '3 seconds',
      value: 3,
      format: 'duration',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: 'Spark trigger `3 seconds`, watermark `5 seconds`, stream-stream join bound `300s`',
      },
    },
    {
      id: 'clinic.pgTables',
      label: { en: 'PostgreSQL 16 state & KPI tables', ar: 'جداول PostgreSQL 16 للحالة والمؤشرات' },
      display: '8',
      value: 8,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: '8 PostgreSQL tables (`clinic_events`, `pharmacy_events`, `active_clinic_queue`',
      },
    },
    {
      id: 'clinic.dashboardViews',
      label: { en: 'Streamlit views', ar: 'شاشات Streamlit' },
      display: '5',
      value: 5,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote: 'lazy 5-view switcher (`Floor & Overview`, `Clinic Queue & Wait Times`',
      },
    },
  ],
  stack: [
    {
      label: { en: 'Ingestion & Gatekeeping', ar: 'الاستيعاب وبوابة التحقق' },
      items: ['Apache Kafka 3.9.1 (KRaft)', 'Apache NiFi 2.10.0', 'Groovy Schema Validation', 'REST API Deployer'],
    },
    {
      label: { en: 'Stream Processing', ar: 'معالجة البث' },
      items: ['Apache Spark 3.5.7', 'PySpark Structured Streaming', 'psycopg2 ThreadedConnectionPool'],
    },
    {
      label: { en: 'Storage & Live UI', ar: 'التخزين وواجهة القيادة' },
      items: ['PostgreSQL 16 (clinic_queue)', 'Streamlit + Plotly', 'Docker Compose (6 containers)'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Hybrid Streaming + Background SLA Sweeper with Advisory Locks',
        ar: 'بث لحظي هجين مع مراقب SLA محمي بالأقفال الاستشارية',
      },
      body: {
        en: 'Avoids the Kafka quiet-interval blind spot where `foreachBatch` never fires by running a `5.0s` daemon sweeper serialized via `pg_advisory_xact_lock` (`17001` / `17002`) so streaming batches and SLA sweeps never race or deadlock.',
        ar: 'يعالج توقف `foreachBatch` أثناء فترات الهدوء عبر خيط `5.0s` منسق مع الدفعات بقفل `pg_advisory_xact_lock` (`17001` / `17002`) لمنع أي تعارض أو اختناق.',
      },
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote:
          'Solves the classic Kafka-streaming blind spot where `foreachBatch` never fires during quiet intervals by running a 5s daemon sweeper serialized with `pg_advisory_xact_lock` (`17001` / `17002`) so streaming batches and sweeper sweeps never race or deadlock.',
      },
    },
    {
      title: {
        en: 'Monotonic State Machines & Out-of-Order Protection',
        ar: 'آلات حالة رتيبة وحماية ضد الأحداث المتأخرة',
      },
      body: {
        en: 'Enforces `VISIT_STATUS_RANK` / `RX_STATUS_RANK`, `COALESCE`, `LEAST`/`GREATEST`, and timestamp guards (`WHERE room_status.last_event_time <= EXCLUDED.last_event_time`) so replayed messages cannot resurrect completed visits.',
        ar: 'يفرض ترتيب حالات رتيب (`VISIT_STATUS_RANK` و`RX_STATUS_RANK`) وحراس طوابع زمنية حتى لا تعيد الرسائل المعادة إحياء زيارات مكتملة.',
      },
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote:
          'Uses `VISIT_STATUS_RANK` / `RX_STATUS_RANK`, `COALESCE`, `LEAST`/`GREATEST`, and `WHERE room_status.last_event_time <= EXCLUDED.last_event_time` so replayed or out-of-order Kafka messages cannot resurrect completed visits or overwrite newer room statuses.',
      },
    },
    {
      title: {
        en: 'In-Pass NiFi REST Provisioning & DLQ Gatekeeping',
        ar: 'تجهيز NiFi عبر REST وبوابة عزل الأخطاء DLQ',
      },
      body: {
        en: '`deploy_flow.py` builds the `10`-processor NiFi `2.10.0` canvas via REST API, and Groovy scripts enforce PostgreSQL `VARCHAR(N)` bounds before Spark ingestion to prevent `StringDataRightTruncation`.',
        ar: 'يبني `deploy_flow.py` تدفق `NiFi 2.10.0` بالكامل عبر `REST API` وتفحص سكربتات `Groovy` حدود النصوص قبل وصولها إلى `Spark` و`PostgreSQL`.',
      },
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote:
          '`deploy_flow.py` provisions the entire NiFi 2.10.0 canvas via REST API (zero manual XML templates), and Groovy scripts validate PostgreSQL `VARCHAR(N)` bounds before Spark ingestion to prevent `StringDataRightTruncation`.',
      },
    },
    {
      title: {
        en: 'Transient Database Resilience & Pool Eviction',
        ar: 'مرونة المعاملات واستعادة الاتصالات المؤقتة',
      },
      body: {
        en: 'Custom `execute_in_transaction` retries PostgreSQL SQLSTATE codes (`40001`, `40P01`, `55P03`, `08*`, `57P*`) with exponential backoff and evicts broken connections from `ThreadedConnectionPool`.',
        ar: 'دالة `execute_in_transaction` تعيد محاولة رموز `PostgreSQL` العابرة مع تأخير أسي وتستبعد الاتصالات المعطلة من مجمع الاتصالات.',
      },
      evidence: {
        kind: 'audit',
        section: 'big data project',
        quote:
          'Custom `execute_in_transaction` retries PostgreSQL SQLSTATE codes (`40001`, `40P01`, `55P03`, `08*`, `57P*`) with exponential backoff and broken-connection pool eviction.',
      },
    },
  ],
  explorer: {
    kind: 'pipeline',
    graph: {
      id: 'clinic-queue',
      defaultSelected: 'nifi',
      headerStats: [
        {
          label: { en: 'Containers', ar: 'حاويات' },
          value: '6',
          evidence: {
            kind: 'audit',
            section: 'big data project',
            quote: '6 containers (`kafka`, `kafka-init`, `postgres`, `nifi`, `spark-clinic`, `spark-pharmacy`)',
          },
        },
        {
          label: { en: 'Kafka topology', ar: 'قنوات Kafka' },
          value: '6 topics × 3 partitions',
          evidence: {
            kind: 'audit',
            section: 'big data project',
            quote: '6 topics × 3 partitions (`clinic-events-raw`, `clinic-events-clean`, `clinic-events-dlq`',
          },
        },
        {
          label: { en: 'PostgreSQL tables', ar: 'جداول PostgreSQL' },
          value: '8',
          evidence: {
            kind: 'audit',
            section: 'big data project',
            quote: '8 PostgreSQL tables (`clinic_events`, `pharmacy_events`, `active_clinic_queue`',
          },
        },
        {
          label: { en: 'Wait SLA', ar: 'حد الانتظار SLA' },
          value: '10.0s',
          evidence: {
            kind: 'audit',
            section: 'big data project',
            quote: 'background SLA sweeper `5.0s`, wait SLA `10.0s`',
          },
        },
      ],
      nodes: [
        {
          id: 'generator',
          type: 'pipeline',
          position: { x: 0, y: 20 },
          data: {
            title: 'Python Stateful Simulator',
            subtitle: { en: 'Clinic & pharmacy events + fault injector', ar: 'محاكي العيادات والصيدلية وحقن الأخطاء' },
            category: 'source',
            chips: ['CHECK_IN', 'RX_RECEIVED'],
            inspector: [
              {
                title: { en: 'Simulated hospital topology', ar: 'بنية المستشفى المحاكاة' },
                facts: [
                  {
                    label: { en: 'Event types', ar: 'أنواع الأحداث' },
                    value: '4 clinic · 3 pharmacy',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote:
                        'Emits 4 clinic event types (`CHECK_IN`, `CONSULT_START`, `CONSULT_END`, `ROOM_STATUS`) keyed by `visit_id`/`room_id` to Kafka topic `clinic-events-raw`, and 3 pharmacy event types (`RX_RECEIVED`, `DISPENSE_START`, `DISPENSED`)',
                    },
                  },
                  {
                    label: { en: 'Floor topology', ar: 'توزيع الأقسام والغرف' },
                    value: '5 depts · 10 rooms · 10 doctors · 4 kiosks · 3 counters',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote:
                        '5 departments, 10 consultation rooms (`ROOM-101`–`ROOM-502`), 10 doctors (`DOC-01`–`DOC-10`), 4 kiosks (`KIOSK-01`–`KIOSK-04`), 3 pharmacy counters (`PHARM-C1`–`PHARM-C3`)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'kafka-raw',
          type: 'pipeline',
          position: { x: 0, y: 215 },
          data: {
            title: 'Kafka Raw Topics',
            subtitle: { en: 'KRaft 3.9.1 ingress topics', ar: 'قنوات الدخول الخام KRaft 3.9.1' },
            category: 'broker',
            chips: ['clinic-events-raw', 'pharmacy-events-raw'],
            inspector: [
              {
                title: { en: 'Broker configuration', ar: 'إعدادات الوسيط' },
                facts: [
                  {
                    label: { en: 'Version & partitions', ar: 'الإصدار والتجزئة' },
                    value: 'Kafka 3.9.1 · 6 topics × 3 partitions',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'Apache Kafka `3.9.1` (KRaft mode, 6 topics × 3 partitions)',
                    },
                  },
                  {
                    label: { en: 'Producer client', ar: 'مكتبة الإنتاج' },
                    value: 'kafka-python-ng==2.2.3',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: '`kafka-python-ng==2.2.3`, Apache Kafka `3.9.1` (KRaft mode, 6 topics × 3 partitions)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'nifi',
          type: 'pipeline',
          position: { x: 0, y: 410 },
          data: {
            title: 'Apache NiFi 2.10.0 ETL',
            subtitle: { en: 'Groovy schema gate & enrichment', ar: 'بوابة تحقق Groovy والإثراء' },
            category: 'processor',
            chips: ['validate_clinic.groovy', 'acks=all'],
            inspector: [
              {
                title: { en: 'REST-provisioned flow', ar: 'تدفق مهيأ عبر REST' },
                facts: [
                  {
                    label: { en: 'Canvas topology', ar: 'بنية التدفق' },
                    value: '1 group · 10 processors · 12 connections',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: '1 Process Group, 1 `Kafka3ConnectionService`, 10 processors (5 per branch), 12 connections (6 per branch)',
                    },
                  },
                  {
                    label: { en: 'Version & REST deploy', ar: 'الإصدار والنشر' },
                    value: 'Apache NiFi 2.10.0 (deploy_flow.py)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'Apache NiFi `2.10.0`',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'kafka-dlq',
          type: 'pipeline',
          position: { x: 390, y: 410 },
          data: {
            title: 'Kafka DLQ Topics',
            subtitle: { en: 'Malformed & schema rejects', ar: 'عزل الرسائل التالفة والمرفوضة' },
            category: 'dlq',
            chips: ['clinic-events-dlq', 'pharmacy-events-dlq'],
            inspector: [
              {
                title: { en: 'Dead-letter isolation', ar: 'عزل الأخطاء' },
                facts: [
                  {
                    label: { en: 'Audit logging', ar: 'تسجيل التحذيرات' },
                    value: 'LogAttribute (WARN)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'invalid events to `clinic-events-dlq` / `pharmacy-events-dlq` + `LogAttribute` (`WARN`)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'kafka-clean',
          type: 'pipeline',
          position: { x: 390, y: 215 },
          data: {
            title: 'Kafka Clean Topics',
            subtitle: { en: 'Validated & enriched streams', ar: 'قنوات البث النظيفة والمُثراة' },
            category: 'broker',
            chips: ['clinic-events-clean', 'pharmacy-events-clean'],
            inspector: [
              {
                title: { en: 'Consumer pacing', ar: 'ضبط استهلاك الدفعات' },
                facts: [
                  {
                    label: { en: 'Spark batch pacing', ar: 'حدود الدفعة والتجزئة' },
                    value: 'maxOffsetsPerTrigger = 2000 · shuffle = 3',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: '`maxOffsetsPerTrigger = 2000`, `shuffle.partitions = 3`',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'spark-clinic',
          type: 'pipeline',
          position: { x: 680, y: 90 },
          data: {
            title: 'Spark Clinic Job',
            subtitle: { en: 'Dual query + 5.0s SLA sweeper', ar: 'استعلامان + مراقب SLA كل 5.0s' },
            category: 'processor',
            port: ':4040',
            chips: ['3s trigger', '5.0s sweeper'],
            inspector: [
              {
                title: { en: 'Structured Streaming job', ar: 'مهمة البث المهيكَل' },
                facts: [
                  {
                    label: { en: 'Trigger & watermark', ar: 'التشغيل والعلامة المائية' },
                    value: '3 seconds · 5 seconds · 300s join',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'Spark trigger `3 seconds`, watermark `5 seconds`, stream-stream join bound `300s`',
                    },
                  },
                  {
                    label: { en: 'Engine & pool', ar: 'المحرك ومجمع الاتصال' },
                    value: 'Apache Spark 3.5.7 (ThreadedConnectionPool)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote:
                        'Apache Spark `3.5.7` (`apache/spark:3.5.7-scala2.12-java17-python3-ubuntu`), PySpark Structured Streaming (`clinic_job/job.py`, `pharmacy_job/job.py`), `psycopg2-binary==2.9.10` (`ThreadedConnectionPool`)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'spark-pharmacy',
          type: 'pipeline',
          position: { x: 680, y: 300 },
          data: {
            title: 'Spark Pharmacy Job',
            subtitle: { en: 'Dual query + 5.0s SLA sweeper', ar: 'استعلامان + مراقب SLA كل 5.0s' },
            category: 'processor',
            port: ':4041',
            chips: ['3s trigger', '5.0s sweeper'],
            inspector: [
              {
                title: { en: 'Structured Streaming job', ar: 'مهمة البث المهيكَل' },
                facts: [
                  {
                    label: { en: 'Windowed metrics', ar: 'نوافذ المؤشرات' },
                    value: '1 minute · 5 seconds watermark',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'Uses `5 seconds` watermark + bounded (`300s` default) 2-way stream-stream inner joins + `groupBy(window("event_time", "1 minute"), ...)`',
                    },
                  },
                  {
                    label: { en: 'SLA sweeper cadence', ar: 'دورية فحص SLA' },
                    value: '5.0s · pharmacy_queue >= 8',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'Daemon thread every `5.0s` evaluates still-waiting SLA thresholds (`NOW() - check_in_time >= 10s`, `dept_queue >= 5`, `pharmacy_queue >= 8`, `counter_queue >= 4`)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'postgres',
          type: 'pipeline',
          position: { x: 960, y: 120 },
          data: {
            title: 'PostgreSQL 16 clinic_queue',
            subtitle: { en: 'Advisory-locked state & KPIs', ar: 'جداول الحالة والأقفال الاستشارية' },
            category: 'storage',
            chips: ['active_clinic_queue', 'operational_alerts'],
            inspector: [
              {
                title: { en: 'Concurrency & durability', ar: 'التزامن والموثوقية' },
                facts: [
                  {
                    label: { en: 'State & KPI schema', ar: 'مخطط الجداول' },
                    value: 'PostgreSQL 16 (8 tables)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'PostgreSQL 16 (`clinic_queue` database, 8 tables)',
                    },
                  },
                  {
                    label: { en: 'Advisory lock keys', ar: 'مفاتيح الأقفال الاستشارية' },
                    value: 'pg_advisory_xact_lock (17001 / 17002)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'serialized with `pg_advisory_xact_lock` (`17001` / `17002`)',
                    },
                  },
                  {
                    label: { en: 'Transient DB retry', ar: 'معالجة الأخطاء العابرة' },
                    value: 'execute_in_transaction (exponential backoff)',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote:
                        'Custom `execute_in_transaction` retries PostgreSQL SQLSTATE codes (`40001`, `40P01`, `55P03`, `08*`, `57P*`) with exponential backoff and broken-connection pool eviction.',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'streamlit',
          type: 'pipeline',
          position: { x: 960, y: 335 },
          data: {
            title: 'Streamlit Command Center',
            subtitle: { en: '5 live operational views', ar: '5 شاشات قيادة لحظية' },
            category: 'serving',
            port: ':8501',
            chips: ['5 views', '3s / 5s / 10s'],
            inspector: [
              {
                title: { en: 'Operational dashboard', ar: 'لوحة القيادة' },
                facts: [
                  {
                    label: { en: 'Views & auto-refresh', ar: 'الشاشات والتحديث' },
                    value: '5 views · 3s/5s/10s/Off',
                    evidence: {
                      kind: 'audit',
                      section: 'big data project',
                      quote: 'auto-refresh (`3s`/`5s`/`10s`/`Off`) and lazy 5-view switcher (`Floor & Overview`, `Clinic Queue & Wait Times`, `Pharmacy Queue & Turnaround`, `SLA Alerts & Escalations`, `Live Event Log`)',
                    },
                  },
                ],
              },
            ],
          },
        },
      ],
      edges: [
        { id: 'c-e1', source: 'generator', target: 'kafka-raw', type: 'data', data: { kind: 'data' } },
        { id: 'c-e2', source: 'kafka-raw', target: 'nifi', type: 'data', data: { kind: 'data' } },
        { id: 'c-e3', source: 'nifi', target: 'kafka-dlq', type: 'data', data: { kind: 'reject', label: 'schema reject' } },
        { id: 'c-e4', source: 'nifi', target: 'kafka-clean', type: 'data', data: { kind: 'data', label: 'valid + enriched' } },
        { id: 'c-e5', source: 'kafka-clean', target: 'spark-clinic', type: 'data', data: { kind: 'data' } },
        { id: 'c-e6', source: 'kafka-clean', target: 'spark-pharmacy', type: 'data', data: { kind: 'data' } },
        { id: 'c-e7', source: 'spark-clinic', target: 'postgres', type: 'data', data: { kind: 'data' } },
        { id: 'c-e8', source: 'spark-pharmacy', target: 'postgres', type: 'data', data: { kind: 'data' } },
        { id: 'c-e9', source: 'postgres', target: 'streamlit', type: 'data', data: { kind: 'data' } },
      ],
    },
  },
  cardVisual: 'schematic',
  schematic: {
    ariaLabel: {
      en: 'Outpatient Clinic & Pharmacy streaming architecture: Stateful Simulator through Apache NiFi 2.10.0 Groovy gate into clean Kafka and DLQ topics, Spark 3.5.7 dual jobs, PostgreSQL 16 with 5.0s advisory-locked SLA sweeper, and 5-view Streamlit command center.',
      ar: 'معمارية بث العيادات والصيدلية: المحاكي إلى بوابة Apache NiFi 2.10.0 نحو Kafka و DLQ ثم Spark 3.5.7 و PostgreSQL 16 مع مراقب SLA كل 5.0s ولوحة Streamlit من 5 شاشات.',
    },
    headerLeft: 'streaming_topology · 6 containers',
    headerRight: '6 topics × 3 partitions · 5.0s sweeper',
    lanes: ['Clean stream · 3s Spark trigger', 'DLQ & advisory-locked sweeper · pg_advisory_xact_lock'],
    nodes: [
      { id: 'sim', label: 'Simulator', sublabel: '5 depts · 10 rooms', col: 0, row: 0 },
      { id: 'nifi', label: 'NiFi 2.10.0', sublabel: 'Groovy schema gate', col: 1, row: 0, tone: 'accent' },
      { id: 'spark', label: 'Spark 3.5.7', sublabel: '3s micro-batch', col: 2, row: 0 },
      { id: 'pg', label: 'PostgreSQL 16', sublabel: '8 tables · state', col: 3, row: 0 },
      { id: 'ui', label: 'Streamlit', sublabel: '5 live views', col: 4, row: 0, tone: 'accent-2' },
      { id: 'dlq', label: 'Kafka DLQ', sublabel: 'clinic & pharmacy', col: 1, row: 1, tone: 'danger' },
      { id: 'sla', label: 'SLA Sweeper', sublabel: '5.0s · 17001 / 17002', col: 3, row: 1, tone: 'accent' },
    ],
    edges: [
      { from: 'sim', to: 'nifi' },
      { from: 'nifi', to: 'spark' },
      { from: 'spark', to: 'pg' },
      { from: 'pg', to: 'ui' },
      { from: 'nifi', to: 'dlq', tone: 'danger' },
      { from: 'sla', to: 'pg', tone: 'accent' },
    ],
    footerLeft: 'active_clinic_queue · operational_alerts',
    footerRight: 'wait SLA 10.0s · 5 seconds watermark',
    evidence: [
      {
        kind: 'audit',
        section: 'big data project',
        quote: 'Apache NiFi `2.10.0`',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: 'Apache Spark `3.5.7`',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: 'PostgreSQL 16 (`clinic_queue` database, 8 tables)',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: '6 containers (`kafka`, `kafka-init`, `postgres`, `nifi`, `spark-clinic`, `spark-pharmacy`)',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: '6 topics × 3 partitions (`clinic-events-raw`, `clinic-events-clean`, `clinic-events-dlq`',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: '5 departments, 10 consultation rooms',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: 'Spark trigger `3 seconds`, watermark `5 seconds`, stream-stream join bound `300s`, background SLA sweeper `5.0s`, wait SLA `10.0s`',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: '3s `processingTime` trigger',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: 'lazy 5-view switcher (`Floor & Overview`',
      },
      {
        kind: 'audit',
        section: 'big data project',
        quote: '`pg_advisory_xact_lock` (`17001` / `17002`)',
      },
    ],
  },
  gallery: [
    {
      assetId: 'clinic-queue/dashboard_overview',
      caption: {
        en: 'Live Streamlit Floor & Overview command center displaying active clinic/pharmacy queues and SLA alerts.',
        ar: 'شاشة النظرة العامة الحية في Streamlit تعرض الطوابير النشطة للعيادات والصيدلية وتنبيهات SLA.',
      },
      sourcePath: 'big data project/report/screenshots/dashboard_overview.png',
      role: 'cover',
      surface: 'light',
      priority: 'P1',
    },
    {
      assetId: 'clinic-queue/terminals_live',
      caption: {
        en: 'Live multi-terminal execution showing simulator, NiFi flow deployment, and dual Spark streaming workers.',
        ar: 'تشغيل حي متعدد الطرفيات يوضح المحاكي ونشر تدفق NiFi ومهمتي Spark Streaming.',
      },
      sourcePath: 'big data project/report/screenshots/terminals_live.png',
      role: 'gallery',
      surface: 'dark',
      priority: 'P1',
    },
  ],
  assistantHints: {
    triggers: {
      en: ['clinic', 'hospital', 'pharmacy', 'queue', 'nifi', 'dlq', 'groovy', 'sla', 'streamlit', 'advisory lock'],
      ar: ['عيادة', 'مستشفى', 'صيدلية', 'طابور', 'طوابير', 'نيفاي', 'قفل', 'تنبيهات'],
    },
  },
} as const satisfies Project;
