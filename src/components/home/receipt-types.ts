import type { LocalizedString } from '@/types/app';
import type { Evidence } from '@/types/content';

export interface ReceiptSelection {
  readonly id: string;
  readonly display: string;
  readonly label: LocalizedString;
  readonly contextTitle?: LocalizedString;
  readonly detail?: LocalizedString;
  readonly evidence: Evidence;
}
