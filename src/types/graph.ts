import type { LocalizedString } from './app';
import type { Evidence } from './content';

export type NodeCategory =
  | 'source'
  | 'broker'
  | 'processor'
  | 'storage'
  | 'orchestrator'
  | 'serving'
  | 'dlq';

export type EdgeKind = 'data' | 'reject' | 'alert' | 'control';

export interface InspectorFact {
  readonly label: LocalizedString;
  readonly value: string;
  readonly evidence: Evidence;
}

export interface InspectorSection {
  readonly title: LocalizedString;
  readonly facts: readonly InspectorFact[];
}

export interface PipelineNodeData extends Record<string, unknown> {
  readonly title: string;
  readonly subtitle: LocalizedString;
  readonly category: NodeCategory;
  readonly port?: string;
  readonly chips: readonly string[];
  readonly inspector: readonly InspectorSection[];
  readonly snippet?: {
    readonly language: 'json' | 'sql' | 'python';
    readonly code: string;
    readonly evidence: Extract<Evidence, { kind: 'source-file' }>;
  };
}

export interface DataEdgeData extends Record<string, unknown> {
  readonly kind: EdgeKind;
  readonly label?: string;
}

export interface PipelineNode {
  readonly id: string;
  readonly type: 'pipeline';
  readonly position: { readonly x: number; readonly y: number };
  readonly data: PipelineNodeData;
}

export interface DataEdge {
  readonly id: string;
  readonly source: string;
  readonly target: string;
  readonly type: 'data';
  readonly data: DataEdgeData;
}

export interface GraphLane {
  readonly id: string;
  readonly label: LocalizedString;
  readonly y: number;
  readonly height: number;
}

export interface ArchitectureGraph {
  readonly id: string;
  readonly headerStats?: readonly {
    readonly label: LocalizedString;
    readonly value: string;
    readonly evidence: Evidence;
  }[];
  readonly nodes: readonly PipelineNode[];
  readonly edges: readonly DataEdge[];
  readonly lanes?: readonly GraphLane[];
  readonly defaultSelected: string;
}
