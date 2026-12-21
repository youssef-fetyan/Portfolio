import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_ROOT =
  process.env.PORTFOLIO_SOURCE_ROOT ?? path.resolve(process.cwd(), 'data-sources');
const PUBLIC_IMAGES_DIR = path.resolve(process.cwd(), 'public', 'images', 'projects');
const PUBLIC_DOCS_DIR = path.resolve(process.cwd(), 'public', 'docs');
const MANIFEST_OUT = path.resolve(process.cwd(), 'src', 'content', 'assets.generated.ts');

const CURATION_MAP = [
  // customer-retention (8)
  {
    id: 'customer-retention/page1_overview',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/page1_overview.png',
    outName: 'page1_overview.webp',
  },
  {
    id: 'customer-retention/page3_cohort_retention',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/page3_cohort_retention.png',
    outName: 'page3_cohort_retention.webp',
  },
  {
    id: 'customer-retention/page2_one_time_vs_repeat',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/page2_one_time_vs_repeat.png',
    outName: 'page2_one_time_vs_repeat.webp',
  },
  {
    id: 'customer-retention/page4_first_category',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/page4_first_category.png',
    outName: 'page4_first_category.webp',
  },
  {
    id: 'customer-retention/page5_ml_prediction',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/page5_ml_prediction.png',
    outName: 'page5_ml_prediction.webp',
  },
  {
    id: 'customer-retention/ml_feature_importance',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/ml_feature_importance.png',
    outName: 'ml_feature_importance.webp',
  },
  {
    id: 'customer-retention/ml_confusion_matrix',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/ml_confusion_matrix.png',
    outName: 'ml_confusion_matrix.webp',
  },
  {
    id: 'customer-retention/ml_decision_tree',
    slug: 'customer-retention',
    srcRel: 'BI Project/docs/screenshots/ml_decision_tree.png',
    outName: 'ml_decision_tree.webp',
  },

  // clinic-queue (2)
  {
    id: 'clinic-queue/dashboard_overview',
    slug: 'clinic-queue',
    srcRel: 'big data project/report/screenshots/dashboard_overview.png',
    outName: 'dashboard_overview.webp',
  },
  {
    id: 'clinic-queue/terminals_live',
    slug: 'clinic-queue',
    srcRel: 'big data project/report/screenshots/terminals_live.png',
    outName: 'terminals_live.webp',
  },

  // olist-pipeline (6)
  {
    id: 'olist-pipeline/dashboard_overview',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/dashboard_overview.jpg',
    outName: 'dashboard_overview.webp',
  },
  {
    id: 'olist-pipeline/airflow_dags',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/airflow_dags.jpg',
    outName: 'airflow_dags.webp',
  },
  {
    id: 'olist-pipeline/erd_preview',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/erd_preview.jpg',
    outName: 'erd_preview.webp',
  },
  {
    id: 'olist-pipeline/dashboard_products',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/dashboard_products.jpg',
    outName: 'dashboard_products.webp',
  },
  {
    id: 'olist-pipeline/dashboard_payments',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/dashboard_payments.jpg',
    outName: 'dashboard_payments.webp',
  },
  {
    id: 'olist-pipeline/dashboard_reviews',
    slug: 'olist-pipeline',
    srcRel: 'retail-data-pipeline/docs/screenshots/dashboard_reviews.jpg',
    outName: 'dashboard_reviews.webp',
  },

  // oracle-concurrency-lab (10)
  {
    id: 'oracle-concurrency-lab/01_deadlock_ora00060',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/deadlock/01_deadlock_ora00060.png',
    outName: '01_deadlock_ora00060.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_blocking_active',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/blocking/01_blocking_active.png',
    outName: '01_blocking_active.webp',
  },
  {
    id: 'oracle-concurrency-lab/02_blocking_resolved',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/blocking/02_blocking_resolved.png',
    outName: '02_blocking_resolved.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_register_shipment_test',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/procedures/01_register_shipment_test.png',
    outName: '01_register_shipment_test.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_trigger_and_log_output',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/triggers/01_trigger_and_log_output.png',
    outName: '01_trigger_and_log_output.webp',
  },
  {
    id: 'oracle-concurrency-lab/03_user2_grant_option',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/users_and_privileges/03_user2_grant_option.png',
    outName: '03_user2_grant_option.webp',
  },
  {
    id: 'oracle-concurrency-lab/02_user1_privileges_made',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/users_and_privileges/02_user1_privileges_made.png',
    outName: '02_user1_privileges_made.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_dba_privileges',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/users_and_privileges/01_dba_privileges.png',
    outName: '01_dba_privileges.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_tables_and_sample_data',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/tables_and_data/01_tables_and_sample_data.png',
    outName: '01_tables_and_sample_data.webp',
  },
  {
    id: 'oracle-concurrency-lab/01_views_output',
    slug: 'oracle-concurrency-lab',
    srcRel: 'Warehouse-Inventory-System/screenshots/views/01_views_output.png',
    outName: '01_views_output.webp',
  },
];

const DOC_COPIES = [
  {
    srcRel: 'retail-data-pipeline/docs/erd.pdf',
    destName: 'olist-erd.pdf',
  },
];

async function run() {
  let totalBytes = 0;
  const manifestEntries = [];

  for (const item of CURATION_MAP) {
    const srcAbs = path.resolve(SOURCE_ROOT, item.srcRel);
    if (!fs.existsSync(srcAbs)) {
      throw new Error(`Missing source screenshot: ${srcAbs}`);
    }

    const outDir = path.join(PUBLIC_IMAGES_DIR, item.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const outAbs = path.join(outDir, item.outName);

    const { data: webpBuffer, info } = await sharp(srcAbs)
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });

    fs.writeFileSync(outAbs, webpBuffer);
    totalBytes += webpBuffer.length;

    const blurBuffer = await sharp(srcAbs)
      .resize({ width: 16, withoutEnlargement: true })
      .webp({ quality: 40 })
      .toBuffer();

    manifestEntries.push({
      id: item.id,
      src: `/images/projects/${item.slug}/${item.outName}`,
      width: info.width,
      height: info.height,
      blurDataURL: `data:image/webp;base64,${blurBuffer.toString('base64')}`,
    });
  }

  fs.mkdirSync(PUBLIC_DOCS_DIR, { recursive: true });
  for (const doc of DOC_COPIES) {
    const srcAbs = path.resolve(SOURCE_ROOT, doc.srcRel);
    if (!fs.existsSync(srcAbs)) {
      throw new Error(`Missing source doc: ${srcAbs}`);
    }
    fs.copyFileSync(srcAbs, path.join(PUBLIC_DOCS_DIR, doc.destName));
  }

  manifestEntries.sort((a, b) => a.id.localeCompare(b.id));

  const lines = [
    '// AUTO-GENERATED by scripts/assets/curate-images.mjs — do not edit manually.',
    "import type { CuratedAsset } from '@/types/content';",
    '',
    'export const CURATED_ASSETS = {',
    ...manifestEntries.map(
      (e) =>
        `  ${JSON.stringify(e.id)}: {\n` +
        `    id: ${JSON.stringify(e.id)},\n` +
        `    src: ${JSON.stringify(e.src)},\n` +
        `    width: ${e.width},\n` +
        `    height: ${e.height},\n` +
        `    blurDataURL: ${JSON.stringify(e.blurDataURL)},\n` +
        `  },`,
    ),
    '} as const satisfies Readonly<Record<string, CuratedAsset>>;',
    '',
    'export type CuratedAssetId = keyof typeof CURATED_ASSETS;',
    '',
    'export function getCuratedAsset(id: string): CuratedAsset | undefined {',
    '  return (CURATED_ASSETS as Readonly<Record<string, CuratedAsset>>)[id];',
    '}',
    '',
  ];

  fs.mkdirSync(path.dirname(MANIFEST_OUT), { recursive: true });
  fs.writeFileSync(MANIFEST_OUT, lines.join('\n'), 'utf8');

  const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(
    `[curate-images] Generated ${manifestEntries.length} WebP files (${totalMB} MB total) + ${DOC_COPIES.length} PDF(s).`,
  );

  if (totalBytes > 4 * 1024 * 1024) {
    throw new Error(`Total curated WebP size (${totalMB} MB) exceeded 4.00 MB budget.`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
