import type { LocalizedString } from './app';
import type { Evidence, MetricFormat } from './content';

export interface BiDimensionOption {
  readonly id: string;
  readonly label: LocalizedString;
}

export interface BiDimension {
  readonly key: string;
  readonly label: LocalizedString;
  readonly control: 'segmented' | 'multiselect' | 'select';
  readonly options: readonly BiDimensionOption[];
  readonly defaultSelected: readonly string[];
}

export interface BiMeasure {
  readonly key: string;
  readonly label: LocalizedString;
  readonly format: MetricFormat;
}

export interface BiFactRow {
  readonly dims: Readonly<Record<string, string>>;
  readonly measures: Readonly<Record<string, number>>;
}

export interface BiDataset {
  readonly id: string;
  readonly rows: readonly BiFactRow[];
  readonly evidence: Evidence;
}

export type KpiSpec =
  | { readonly kind: 'sum'; readonly measure: string }
  | {
      readonly kind: 'ratio';
      readonly numerator: string;
      readonly denominator: string;
      readonly scale?: 100;
    }
  | { readonly kind: 'static'; readonly metricId: string };

export interface BiKpi {
  readonly id: string;
  readonly label: LocalizedString;
  readonly datasetId: string;
  readonly spec: KpiSpec;
  readonly format: MetricFormat;
}

export type ChartKind =
  | 'area'
  | 'bar-h'
  | 'bar'
  | 'donut'
  | 'reconciliation'
  | 'cohort-heatmap'
  | 'scatter';

export interface BiChart {
  readonly id: string;
  readonly kind: ChartKind;
  readonly title: LocalizedString;
  readonly datasetId: string;
  readonly groupBy: string;
  readonly measures: readonly string[];
  readonly respondsTo: readonly string[];
  readonly note?: LocalizedString;
}

export interface DagStripConfig {
  readonly schedule: string;
  readonly dags: readonly { readonly id: string; readonly tasks: readonly string[] }[];
  readonly linkLabel?: string;
}

export interface EndpointGroup {
  readonly tab: string;
  readonly endpoints: readonly string[];
}

export interface BiSandboxConfig {
  readonly currency: 'gbp' | 'usd' | 'brl';
  readonly datasets: readonly BiDataset[];
  readonly dimensions: readonly BiDimension[];
  readonly kpis: readonly BiKpi[];
  readonly charts: readonly BiChart[];
  readonly dagStrip?: DagStripConfig;
  readonly endpointGroups?: readonly EndpointGroup[];
  readonly scopeNote?: LocalizedString;
}

export type FilterState = Readonly<Record<string, readonly string[]>>;

export interface ReconciliationCheck {
  readonly metricId: string;
  readonly expected: number;
  readonly actual: number;
  readonly tolerance: number;
  readonly pass: boolean;
}

export interface ExtractedBundle {
  readonly generatedAt: string;
  readonly script: string;
  readonly inputs: readonly {
    readonly file: string;
    readonly sha256: string;
    readonly rows: number;
  }[];
  readonly reconciliation: readonly ReconciliationCheck[];
  readonly datasets: readonly BiDataset[];
}
