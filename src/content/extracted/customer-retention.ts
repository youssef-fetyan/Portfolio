import rawBundle from './customer-retention.json';
import type { BiDataset, ExtractedBundle } from '@/types/bi';

const typedBundle = rawBundle as unknown as ExtractedBundle;

export const CUSTOMER_RETENTION_EXTRACTED_DATASETS: readonly BiDataset[] = typedBundle.datasets;
