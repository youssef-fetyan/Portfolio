import type { Project } from '@/types/content';

export const maritimeLambda = {
  slug: 'maritime-lambda',
  tier: 'featured',
  title: {
    en: 'Smart Maritime Vessel Traffic & Port Intelligence Platform',
    ar: 'منصة ذكاء حركة السفن والموانئ البحرية',
  },
  archetype: {
    en: 'Lambda Architecture · Big Data & Geospatial ML',
    ar: 'معمارية Lambda · بيانات ضخمة وتحليلات مكانية',
  },
  rank: {
    recruiter: 1,
    client: 5,
  },
  lifecycle: ['ingest', 'process', 'store', 'serve'],
  framing: {
    recruiter: {
      question: {
        en: 'How do you process `~46.5M` vessel pings into live maps and daily ML anomalies without double-counting across midnight?',
        ar: 'كيف تعالج `~46.5M` إشارة لسفن بحرية في خرائط حية واكتشاف شذوذ يومي دون احتساب مزدوج عند منتصف الليل؟',
      },
      headline: {
        en: '`18`-service containerized Lambda stack replaying `~46.5M` NOAA AIS vessel positions',
        ar: 'بنية `Lambda` موزّعة من `18` خدمة تعيد بث `~46.5M` سجل لحركة السفن البحرية',
      },
      summary: {
        en: 'Containerized `18`-service Lambda stack replaying `~46.5M` NOAA AIS rows through `Kafka KRaft` and `Spark` into `PostGIS`, `HDFS Parquet`, and `Airflow`-scheduled `K-Means` anomaly detection.',
        ar: 'منصة `Lambda` من `18` خدمة تعيد بث `~46.5M` سجل لحركة السفن عبر `Kafka KRaft` و `Spark` إلى `PostGIS` و `HDFS Parquet`، مع جدولة `Airflow` لاكتشاف السلوك الشاذ بـ `K-Means`.',
      },
      highlights: [
        {
          en: 'Single-read `3`-sink Spark streaming fan-out across `5` isolated HDFS checkpoints with deterministic `MMSI` sorting to prevent PostgreSQL `40P01` deadlocks.',
          ar: 'قراءة واحدة من `Kafka` تتفرع إلى `3` مصبات رئيسية عبر `5` نقاط حفظ معزولة في `HDFS` مع فرز حتمي حسب `MMSI` لمنع تعارضات `40P01` في `PostgreSQL`.',
        },
        {
          en: 'Midnight-crossing dwell session deferral unions day `T-1` Parquet and defers open sessions within `2` hours of `23:59:59` so multi-day port visits are never double-counted.',
          ar: 'آلية تأجيل جلسات المكوث العابرة لمنتصف الليل بدمج بيانات اليوم السابق `T-1` لمنع تكرار احتساب الزيارات الممتدة عبر يومين.',
        },
        {
          en: 'Circular `(sin, cos)` `COG` feature encoding + persisted HDFS `StandardScalerModel` and `KMeansModel` (`k = 5`, `95.0`th percentile anomaly threshold).',
          ar: 'ترميز دائري لزاوية الإبحار `COG` عبر `(sin, cos)` مع حفظ نماذج `StandardScaler` و`KMeans` (`k = 5`) في `HDFS` عند عتبة الشذوذ `95.0`%.',
        },
      ],
      cardMetricIds: ['maritime.aisRows', 'maritime.dockerServices'],
    },
    client: {
      question: {
        en: 'How do port operators track fleet dwell times, congestion, and unusual vessel behavior across `~46.5M` position logs?',
        ar: 'كيف تتابع فرق الموانئ أوقات مكوث السفن والازدحام والسلوك غير المعتاد عبر `~46.5M` سجل موقع؟',
      },
      headline: {
        en: 'Geospatial fleet monitoring, port dwell analytics, and automated anomaly maps',
        ar: 'مراقبة جغرافية لحظية للأسطول وتحليل زمن مكوث الموانئ واكتشاف السلوك الشاذ',
      },
      summary: {
        en: 'Live vessel tracking, port turnaround KPIs, and route heatmaps across `10` US and Egyptian ports, auto-provisioning `4` `Apache Superset` dashboards over `PostGIS`.',
        ar: 'متابعة لحظية لحركة السفن ومؤشرات زمن المكوث عبر `10` موانئ أمريكية ومصرية، مع تشغيل تلقائي لـ `4` لوحات `Apache Superset` فوق `PostGIS`.',
      },
      highlights: [
        {
          en: '`4` auto-provisioned Apache Superset dashboards across `8` registered PostGIS spatial datasets.',
          ar: 'تجهيز تلقائي لـ `4` لوحات قيادة في `Apache Superset` مبنية على `8` مجموعات بيانات مكانية في `PostGIS`.',
        },
        {
          en: 'Automated speed violation alerts (`SOG > 20.0` knots) and `0.05°` maritime route density grids.',
          ar: 'تنبيهات آلية لتجاوز السرعة (`SOG > 20.0` عقدة) وشبكة كثافة مسارات بحرية بدقة `0.05°`.',
        },
        {
          en: 'Zero-downtime staged database upserts (`stg_*_YYYYMMDD`) keep operational dashboards consistent during daily refreshes.',
          ar: 'تحديثات ذرية عبر جداول مرحلية (`stg_*_YYYYMMDD`) تضمن استقرار اللوحات التشغيلية أثناء التحديث اليومي.',
        },
      ],
      cardMetricIds: ['maritime.supersetDashboards', 'maritime.aisRows'],
    },
  },
  metrics: [
    {
      id: 'maritime.aisRows',
      label: { en: 'AIS vessel positions replayed', ar: 'سجلات حركة السفن (AIS)' },
      display: '~46.5M',
      value: 46500000,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '7 daily NOAA CSVs (~18 GB uncompressed, ~6–8M AIS pings/day, ~46.5M-row replay dataset)',
      },
    },
    {
      id: 'maritime.dockerServices',
      label: { en: 'Docker Compose services', ar: 'خدمات Docker' },
      display: '18',
      value: 18,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '18 services (`namenode`, `datanode`, `zeppelin`',
      },
    },
    {
      id: 'maritime.datasetSize',
      label: { en: 'Uncompressed replay archive', ar: 'حجم الأرشيف غير المضغوط' },
      display: '~18 GB',
      format: 'raw',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '~18 GB uncompressed, ~6–8M AIS pings/day, ~46.5M-row replay dataset',
      },
    },
    {
      id: 'maritime.postgisTables',
      label: { en: 'PostGIS spatial tables', ar: 'جداول PostGIS المكانية' },
      display: '14',
      value: 14,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '14 tables + 1 view (`v_active_fleet_state`)',
      },
    },
    {
      id: 'maritime.supersetDashboards',
      label: { en: 'Apache Superset dashboards', ar: 'لوحات Apache Superset' },
      display: '4',
      value: 4,
      format: 'count',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '4 provisioned dashboards across 8 registered PostGIS datasets',
      },
    },
    {
      id: 'maritime.kmeansClusters',
      label: { en: 'MLlib K-Means clusters (95th pct)', ar: 'عناقيد K-Means (عتبة الشذوذ 95%)' },
      display: 'k = 5',
      value: 5,
      format: 'raw',
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '`k = 5` K-Means clusters, `95.0`th percentile anomaly threshold',
      },
    },
  ],
  stack: [
    {
      label: { en: 'Ingestion & Streaming', ar: 'الاستيعاب والبث اللحظي' },
      items: ['Python 3.11 (orjson, lz4)', 'Apache Kafka 3.9.2 (KRaft)', 'PySpark Structured Streaming'],
    },
    {
      label: { en: 'Batch, Lake & ML', ar: 'المعالجة الدفعية والبحيرة وتعلم الآلة' },
      items: ['Apache Spark 3.3.0', 'PySpark MLlib (K-Means)', 'Hadoop HDFS 3.2.1', 'Apache Airflow 2.9.3'],
    },
    {
      label: { en: 'Spatial Serving & BI', ar: 'التخزين المكاني ولوحات القيادة' },
      items: ['PostgreSQL 15 + PostGIS 3.3', 'Apache Superset 3.1.3', 'Docker Compose (18 services)'],
    },
  ],
  engineeringHighlights: [
    {
      title: {
        en: 'Single-Read Three-Sink Streaming with Isolated Checkpoints',
        ar: 'قراءة واحدة بثلاثة مصبات ونقاط حفظ معزولة',
      },
      body: {
        en: 'Reads `raw_ais_positions` once and fans out to `5` independent streaming queries (PostGIS, Kafka+PostGIS speed alerts, HDFS Parquet, validation rejects, JSON rejects) under `/checkpoints/ais_streaming_v2` with deterministic `MMSI` sorting to avoid `40P01` deadlocks.',
        ar: 'يقرأ `raw_ais_positions` مرة واحدة ويتفرع إلى `5` استعلامات بث مستقلة تحت `/checkpoints/ais_streaming_v2` مع فرز حتمي حسب `MMSI` لتجنب تعارضات `40P01`.',
      },
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote:
          'Reads `raw_ais_positions` once and fans out to 5 independent streaming queries (PostGIS, Kafka+PostGIS alerts, HDFS Parquet, validation rejects, JSON rejects), each with its own HDFS checkpoint directory and deterministic `MMSI` sorting/repartitioning to prevent PostgreSQL `40P01` deadlocks.',
      },
    },
    {
      title: {
        en: 'Zero-Downtime Scoped Staging Upserts',
        ar: 'تحديثات ذرية عبر جداول مرحلية مؤرّخة',
      },
      body: {
        en: '`upsert_via_staging` writes batch Spark outputs via JDBC into execution-date-scoped staging tables (`stg_*_YYYYMMDD`), runs atomic `INSERT ... ON CONFLICT DO UPDATE`, then drops the temporary staging table.',
        ar: 'تكتب `upsert_via_staging` مخرجات `Spark` الدفعية في جداول مرحلية مؤرخة (`stg_*_YYYYMMDD`) ثم تنفذ `INSERT ... ON CONFLICT DO UPDATE` ذرياً قبل حذف الجدول المؤقت.',
      },
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote:
          'Batch Spark writes via JDBC to execution-date-scoped staging tables (`stg_*_YYYYMMDD`), executes atomic `INSERT ... ON CONFLICT DO UPDATE`, then drops the temporary staging table.',
      },
    },
    {
      title: {
        en: 'Midnight-Crossing Dwell Session Deferral',
        ar: 'معالجة جلسات المكوث العابرة لمنتصف الليل',
      },
      body: {
        en: '`compute_port_dwell_times` unions day `T-1` Parquet data and defers open-ended sessions within `2` hours (`7200s`) of `23:59:59` so multi-day port visits are never double-counted.',
        ar: 'تدمج `compute_port_dwell_times` بيانات `Parquet` لليوم السابق `T-1` وتؤجل الجلسات المفتوحة ضمن ساعتين من منتصف الليل لمنع التكرار.',
      },
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote:
          '`compute_port_dwell_times` unions day `T-1` Parquet data and filters out open-ended sessions within 2 hours of `23:59:59` so multi-day port visits are never double-counted.',
      },
    },
    {
      title: {
        en: 'Circular COG Encoding & Persisted HDFS Model Registry',
        ar: 'ترميز دائري للاتجاه وسجل نماذج دائم في HDFS',
      },
      body: {
        en: '`vessel_clustering.py` converts `COG` degrees to `(sin, cos)` to remove `0°/360°` wrap-around distortion and reuses persisted HDFS `StandardScalerModel` + `KMeansModel` under `/models/vessel_clustering/` for stable cluster IDs across days.',
        ar: 'يحوّل `vessel_clustering.py` زاوية `COG` إلى `(sin, cos)` لإزالة تشوه الالتفاف `0°/360°` ويعيد استخدام نماذج `HDFS` المحفوظة للحفاظ على ثبات معرفات العناقيد.',
      },
      evidence: {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote:
          '`vessel_clustering.py` converts `COG` degrees to `(sin, cos)` to eliminate `0°/360°` Euclidean wrap-around distortion and reuses a persisted HDFS reference `StandardScalerModel` + `KMeansModel` across days for consistent cluster IDs.',
      },
    },
  ],
  explorer: {
    kind: 'pipeline',
    graph: {
      id: 'maritime-lambda',
      defaultSelected: 'spark-stream',
      headerStats: [
        {
          label: { en: 'Docker services', ar: 'خدمات Docker' },
          value: '18',
          evidence: {
            kind: 'audit',
            section: 'maritime-vessel-traffic-platform-main',
            quote: '18 services (`namenode`, `datanode`, `zeppelin`',
          },
        },
        {
          label: { en: 'Apache Spark cluster', ar: 'عنقدة Apache Spark' },
          value: '3.3.0 · 6 GB / 6 cores',
          evidence: {
            kind: 'audit',
            section: 'maritime-vessel-traffic-platform-main',
            quote: 'Apache Spark `3.3.0` (1 master + 1 worker, 6 GB RAM / 6 cores)',
          },
        },
      ],
      lanes: [
        {
          id: 'speed',
          label: { en: 'Speed Layer · Real-Time Streaming', ar: 'طبقة السرعة · البث اللحظي' },
          y: 40,
          height: 210,
        },
        {
          id: 'batch',
          label: { en: 'Batch & ML Layer · Daily Airflow DAG', ar: 'الطبقة الدفعية وتعلم الآلة · Airflow' },
          y: 280,
          height: 360,
        },
      ],
      nodes: [
        {
          id: 'ais-producer',
          type: 'pipeline',
          position: { x: 0, y: 120 },
          data: {
            title: 'NOAA AIS Producer',
            subtitle: { en: 'Multiprocessing CSV replay', ar: 'إعادة بث CSV متعدد العمليات' },
            category: 'source',
            chips: ['raw_ais_positions', '7 CSVs'],
            inspector: [
              {
                title: { en: 'Replay archive', ar: 'أرشيف البث' },
                facts: [
                  {
                    label: { en: 'Dataset scale', ar: 'حجم البيانات' },
                    value: '~46.5M rows · ~18 GB',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote:
                        '7 daily NOAA CSVs (~18 GB uncompressed, ~6–8M AIS pings/day, ~46.5M-row replay dataset)',
                    },
                  },
                  {
                    label: { en: 'Producer runtime', ar: 'بيئة المنتج' },
                    value: 'Python 3.11 (multiprocessing, orjson)',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Python 3.11 (`ais_stream_producer.py` with `multiprocessing`, `orjson`, `lz4`)',
                    },
                  },
                  {
                    label: { en: 'Partitioning', ar: 'التجزئة' },
                    value: 'MMSI · 3 partitions',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote:
                        '7 NOAA AIS CSVs (`AIS_2024_12_25.csv`–`AIS_2024_12_31.csv`) partitioned by `MMSI` into Kafka topic `raw_ais_positions` (3 partitions)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'kafka',
          type: 'pipeline',
          position: { x: 280, y: 120 },
          data: {
            title: 'Apache Kafka 3.9.2',
            subtitle: { en: 'KRaft event broker', ar: 'وسيط أحداث KRaft' },
            category: 'broker',
            chips: ['raw_ais_positions', 'vessel_speed_alerts'],
            inspector: [
              {
                title: { en: 'Broker topology', ar: 'بنية الوسيط' },
                facts: [
                  {
                    label: { en: 'Version & mode', ar: 'الإصدار والوضع' },
                    value: 'Kafka 3.9.2 (KRaft)',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Apache Kafka `3.9.2` (KRaft mode, `kafka-ui`)',
                    },
                  },
                  {
                    label: { en: 'Topics provisioned', ar: 'القنوات المهيّأة' },
                    value: '4 topics (3 + 1 + 1 + 1)',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote:
                        '4 provisioned (`raw_ais_positions` [3 partitions], `vessel_speed_alerts` [1], plus roadmap topics `port_geofence_events` [1] and `collision_risk_telemetry` [1])',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'spark-stream',
          type: 'pipeline',
          position: { x: 740, y: 120 },
          data: {
            title: 'Spark Structured Streaming',
            subtitle: { en: 'Single-read 3-sink fan-out', ar: 'قراءة واحدة بتفريع إلى 3 مصبات' },
            category: 'processor',
            chips: ['3 sinks', '5 checkpoints'],
            inspector: [
              {
                title: { en: 'Streaming contract', ar: 'عقد البث اللحظي' },
                facts: [
                  {
                    label: { en: 'Watermark & checkpoints', ar: 'العلامة المائية ونقاط الحفظ' },
                    value: '10 minutes · 5 checkpoints',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote:
                        'deduplicates with a `10 minutes` watermark on `BaseDateTime`, and fans out to 3 primary sinks + 2 reject sinks (5 independent checkpoints under `/checkpoints/ais_streaming_v2`)',
                    },
                  },
                  {
                    label: { en: 'Trigger & backfill bounds', ar: 'حدود الدفعات والتشغيل' },
                    value: '500000 offsets · trigger 2',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: '`MAX_OFFSETS_PER_TRIGGER = 500000`, `LIVE_TRIGGER_SECONDS = 2`, `availableNow` backfill mode',
                    },
                  },
                  {
                    label: { en: 'Sentinel nulling', ar: 'تنظيف القيم الشاذة' },
                    value: 'Heading=511 · SOG>=102.2 · COG>=360',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'nulls ITU-R M.1371 sentinel values (`Heading=511`, `SOG>=102.2`, `COG>=360`)',
                    },
                  },
                  {
                    label: { en: 'Cluster resources', ar: 'موارد العنقدة' },
                    value: 'Spark 3.3.0 (6 GB RAM / 6 cores)',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Apache Spark `3.3.0` (1 master + 1 worker, 6 GB RAM / 6 cores)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'postgis',
          type: 'pipeline',
          position: { x: 1200, y: 120 },
          data: {
            title: 'PostGIS 3.3 Spatial DB',
            subtitle: { en: 'Live fleet & daily KPIs', ar: 'حالة الأسطول والمؤشرات اليومية' },
            category: 'storage',
            chips: ['active_fleet_state', 'SRID 4326'],
            inspector: [
              {
                title: { en: 'Spatial warehouse', ar: 'المستودع المكاني' },
                facts: [
                  {
                    label: { en: 'Schema objects', ar: 'مكوّنات المخطط' },
                    value: '14 tables + 1 view',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: '14 tables + 1 view (`v_active_fleet_state`): 7 active tables',
                    },
                  },
                  {
                    label: { en: 'Geometry projection', ar: 'الإسقاط الجغرافي' },
                    value: 'ST_SetSRID(..., 4326)',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'upserts `active_fleet_state` (`ST_SetSRID(ST_MakePoint(lon, lat), 4326)`)',
                    },
                  },
                  {
                    label: { en: 'Reference ports', ar: 'الموانئ المرجعية' },
                    value: '10 US/Egyptian ports',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: '`port_reference` seeded with 10 US/Egyptian ports',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'superset',
          type: 'pipeline',
          position: { x: 1480, y: 120 },
          data: {
            title: 'Apache Superset 3.1.3',
            subtitle: { en: 'Geospatial & AI dashboards', ar: 'لوحات خرائط وتحليلات' },
            category: 'serving',
            chips: ['4 dashboards', '8 datasets'],
            inspector: [
              {
                title: { en: 'Serving layer', ar: 'طبقة العرض' },
                facts: [
                  {
                    label: { en: 'Auto-provisioned assets', ar: 'الأصول المجهّزة آلياً' },
                    value: '4 dashboards · 8 datasets',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: '4 provisioned dashboards across 8 registered PostGIS datasets',
                    },
                  },
                  {
                    label: { en: 'Mapping stack', ar: 'تقنيات الخرائط' },
                    value: 'Superset 3.1.3 · Deck.gl',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Apache Superset `3.1.3` (Deck.gl maps, Carto Voyager/Positron basemaps)',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'hdfs',
          type: 'pipeline',
          position: { x: 740, y: 375 },
          data: {
            title: 'Hadoop HDFS 3.2.1',
            subtitle: { en: 'Parquet lake, rejects & models', ar: 'بحيرة Parquet والمرفوضات والنماذج' },
            category: 'storage',
            chips: ['/raw/ais_historical', '/rejected/', '/models/'],
            inspector: [
              {
                title: { en: 'Data lake layout', ar: 'هيكلة بحيرة البيانات' },
                facts: [
                  {
                    label: { en: 'Storage engine', ar: 'محرك التخزين' },
                    value: 'Hadoop HDFS 3.2.1',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Hadoop HDFS `3.2.1` (`namenode`, `datanode`)',
                    },
                  },
                  {
                    label: { en: 'Historical partitions', ar: 'تقسيم الأرشيف' },
                    value: '/raw/ais_historical/date=YYYY-MM-DD/',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'hdfs://namenode:9000/raw/ais_historical/date=YYYY-MM-DD/',
                    },
                  },
                  {
                    label: { en: 'Reject isolation', ar: 'عزل السجلات المرفوضة' },
                    value: '/rejected/ais_streaming',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'routes corrupt JSON and MMSI/timestamp/lat-lon validation failures to HDFS `/rejected/ais_streaming`',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'spark-batch',
          type: 'pipeline',
          position: { x: 1200, y: 375 },
          data: {
            title: 'Spark Batch & MLlib',
            subtitle: { en: 'Dwell KPIs & K-Means anomalies', ar: 'مؤشرات المكوث وشذوذ K-Means' },
            category: 'processor',
            chips: ['K-Means k=5', '0.05° grid'],
            inspector: [
              {
                title: { en: 'Batch & ML parameters', ar: 'معاملات الدفع وتعلم الآلة' },
                facts: [
                  {
                    label: { en: 'Haversine radius', ar: 'ثابت Haversine' },
                    value: '3440.065 NM',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'spatial formulas (Haversine `3440.065 NM`, `ST_MakePoint(lon, lat)`)',
                    },
                  },
                  {
                    label: { en: 'Dwell & grid thresholds', ar: 'عتبات المكوث والكثافة' },
                    value: '3.0 NM · 0.05° · 20.0 knots',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote:
                        '`3.0 NM` default port catchment radius, `0.05°` density grid, `20.0` knots speed violation threshold',
                    },
                  },
                  {
                    label: { en: 'MLlib clustering', ar: 'تجميع MLlib' },
                    value: 'k = 5 · 95.0 pct anomaly',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: '`k = 5` K-Means clusters, `95.0`th percentile anomaly threshold',
                    },
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'airflow',
          type: 'pipeline',
          position: { x: 1200, y: 575 },
          data: {
            title: 'Airflow 2.9.3 DAG',
            subtitle: { en: 'maritime_batch_kpi_pipeline', ar: 'جدولة المسار اليومي' },
            category: 'orchestrator',
            chips: ['5 tasks', 'LocalExecutor'],
            inspector: [
              {
                title: { en: 'DAG orchestration', ar: 'تنسيق المسار' },
                facts: [
                  {
                    label: { en: 'Executor & metadata DB', ar: 'المنفّذ وقاعدة البيانات' },
                    value: 'Airflow 2.9.3 · PostgreSQL 13',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Apache Airflow `2.9.3` (`LocalExecutor`, PostgreSQL 13 metadata DB)',
                    },
                  },
                  {
                    label: { en: 'Sequential tasks', ar: 'المهام المتسلسلة' },
                    value: '5 tasks',
                    evidence: {
                      kind: 'audit',
                      section: 'maritime-vessel-traffic-platform-main',
                      quote: 'Airflow DAG `maritime_batch_kpi_pipeline`* — 5 sequential tasks',
                    },
                  },
                ],
              },
            ],
          },
        },
      ],
      edges: [
        { id: 'm-e1', source: 'ais-producer', target: 'kafka', type: 'data', data: { kind: 'data' } },
        { id: 'm-e2', source: 'kafka', target: 'spark-stream', type: 'data', data: { kind: 'data', label: 'raw_ais_positions' } },
        { id: 'm-e3', source: 'spark-stream', target: 'postgis', type: 'data', data: { kind: 'data', label: 'active_fleet_state' } },
        { id: 'm-e4', source: 'spark-stream', target: 'kafka', type: 'data', data: { kind: 'alert', label: 'vessel_speed_alerts' } },
        { id: 'm-e5', source: 'spark-stream', target: 'hdfs', type: 'data', data: { kind: 'data', label: 'Parquet + rejects' } },
        { id: 'm-e6', source: 'hdfs', target: 'spark-batch', type: 'data', data: { kind: 'data' } },
        { id: 'm-e7', source: 'airflow', target: 'spark-batch', type: 'data', data: { kind: 'control', label: 'orchestrates' } },
        { id: 'm-e8', source: 'spark-batch', target: 'postgis', type: 'data', data: { kind: 'data', label: 'KPIs + clusters' } },
        { id: 'm-e9', source: 'postgis', target: 'superset', type: 'data', data: { kind: 'data' } },
      ],
    },
  },
  cardVisual: 'schematic',
  schematic: {
    ariaLabel: {
      en: 'Smart Maritime Lambda architecture: AIS Replay to Kafka 3.9.2 to Spark Stream fanning out to PostGIS 3.3, Superset 3.1.3 (4 dashboards), HDFS 3.2.1, and Spark MLlib K-Means.',
      ar: 'معمارية Lambda البحرية: بث AIS إلى Kafka 3.9.2 ثم Spark Stream نحو PostGIS 3.3 و Superset 3.1.3 (4 لوحات) وبحيرة HDFS 3.2.1 وتعلم الآلة Spark MLlib K-Means.',
    },
    headerLeft: 'lambda_topology · 18 services',
    headerRight: '3 primary sinks · 5 checkpoints',
    lanes: ['Speed layer · trigger 2 s', 'Batch & ML layer · Airflow DAG (5 tasks)'],
    nodes: [
      { id: 'ais', label: 'AIS Replay', sublabel: '7 CSVs · ~46.5M', col: 0, row: 0 },
      { id: 'kafka', label: 'Kafka 3.9.2', sublabel: 'KRaft · 4 topics', col: 1, row: 0 },
      { id: 'spark', label: 'Spark Stream', sublabel: '10 minutes watermark', col: 2, row: 0, tone: 'accent' },
      { id: 'postgis', label: 'PostGIS 3.3', sublabel: '14 tables · 4326', col: 3, row: 0 },
      { id: 'superset', label: 'Superset 3.1.3', sublabel: '4 dashboards', col: 4, row: 0 },
      { id: 'hdfs', label: 'HDFS 3.2.1', sublabel: 'Parquet + /models', col: 2, row: 1 },
      { id: 'mllib', label: 'Spark MLlib', sublabel: 'K-Means k=5 · 95.0', col: 3, row: 1, tone: 'accent-2' },
    ],
    edges: [
      { from: 'ais', to: 'kafka' },
      { from: 'kafka', to: 'spark' },
      { from: 'spark', to: 'postgis' },
      { from: 'postgis', to: 'superset' },
      { from: 'spark', to: 'hdfs', tone: 'accent' },
      { from: 'hdfs', to: 'mllib' },
      { from: 'mllib', to: 'postgis', tone: 'accent-2' },
    ],
    footerLeft: 'active_fleet_state · vessel_behavior_clusters',
    footerRight: 'Superset 3.1.3 · 8 datasets',
    evidence: [
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: 'Apache Kafka `3.9.2` (KRaft mode, `kafka-ui`)',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: 'Hadoop HDFS `3.2.1` (`namenode`, `datanode`)',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: 'PostgreSQL 15 + PostGIS `3.3` (`maritime` DB), Apache Superset `3.1.3`',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: 'deduplicates with a `10 minutes` watermark on `BaseDateTime`, and fans out to 3 primary sinks + 2 reject sinks (5 independent checkpoints',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: 'upserts `active_fleet_state` (`ST_SetSRID(ST_MakePoint(lon, lat), 4326)`)',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '18 services (`namenode`, `datanode`, `zeppelin`',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '7 daily NOAA CSVs (~18 GB uncompressed, ~6–8M AIS pings/day, ~46.5M-row replay dataset); `MAX_OFFSETS_PER_TRIGGER = 500000`, `LIVE_TRIGGER_SECONDS = 2`',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '4 provisioned (`raw_ais_positions` [3 partitions]',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '14 tables + 1 view (`v_active_fleet_state`)',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '`k = 5` K-Means clusters, `95.0`th percentile anomaly threshold',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '4 provisioned dashboards across 8 registered PostGIS datasets',
      },
      {
        kind: 'audit',
        section: 'maritime-vessel-traffic-platform-main',
        quote: '5 sequential tasks',
      },
    ],
  },
  gallery: [],
  assistantHints: {
    triggers: {
      en: ['maritime', 'vessel', 'ais', 'lambda', 'hdfs', 'postgis', 'superset', 'kmeans', 'geospatial'],
      ar: ['بحري', 'سفن', 'موانئ', 'لامدا', 'جغرافي', 'شذوذ', 'كافكا', 'سبارك'],
    },
  },
} as const satisfies Project;
