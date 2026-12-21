import type { LocalizedString } from './app';
import type { Evidence } from './content';

export interface TechTabFact {
  readonly label: LocalizedString;
  readonly value: string;
  readonly evidence: Evidence;
}

export type TechTabBlock =
  | {
      readonly kind: 'code';
      readonly language: 'sql' | 'python' | 'json' | 'bash' | 'yaml';
      readonly code: string;
      readonly evidence?: Evidence;
    }
  | {
      readonly kind: 'facts';
      readonly facts: readonly TechTabFact[];
    }
  | {
      readonly kind: 'notes';
      readonly body: LocalizedString;
      readonly evidence?: Evidence;
    };

export interface TechTab {
  readonly id: string;
  readonly label: LocalizedString;
  readonly summary?: LocalizedString;
  readonly blocks: readonly TechTabBlock[];
}
