import type { LocalizedString, Mode } from './app';
import type { ArchitectureGraph } from './graph';
import type { BiSandboxConfig } from './bi';
import type { ConcurrencyLabConfig } from './oracle';
import type { TechTab } from './tech-tabs';

export type AuditSection =
  | 'BI Project'
  | 'big data project'
  | 'maritime-vessel-traffic-platform-main'
  | 'retail-data-pipeline'
  | 'Warehouse-Inventory-System';

export type Evidence =
  | { readonly kind: 'audit'; readonly section: AuditSection; readonly quote: string }
  | { readonly kind: 'resume'; readonly quote: string }
  | { readonly kind: 'source-file'; readonly path: string }
  | {
      readonly kind: 'extracted';
      readonly script: string;
      readonly output: string;
      readonly reconciledWith: readonly string[];
    }
  | { readonly kind: 'derived'; readonly formula: string; readonly inputs: readonly string[] }
  | { readonly kind: 'attested'; readonly source: string };

export type MetricFormat = 'count' | 'percent' | 'gbp' | 'usd' | 'brl' | 'duration' | 'raw';

export interface Metric {
  readonly id: string;
  readonly label: LocalizedString;
  readonly shortUnit?: LocalizedString;
  readonly display: string;
  readonly value?: number;
  readonly format: MetricFormat;
  readonly evidence: Evidence;
  readonly status?: 'live' | 'pending';
}

export type LifecycleStage = 'ingest' | 'process' | 'store' | 'model' | 'serve';
export type Audience = Mode;

export interface Framing {
  readonly question: LocalizedString;
  readonly headline: LocalizedString;
  readonly summary: LocalizedString;
  readonly highlights: readonly LocalizedString[];
  readonly cardMetricIds: readonly [string, string];
}

export type ProjectExplorer =
  | { readonly kind: 'pipeline'; readonly graph: ArchitectureGraph }
  | { readonly kind: 'bi-sandbox'; readonly config: BiSandboxConfig }
  | { readonly kind: 'concurrency-lab'; readonly lab: ConcurrencyLabConfig }
  | { readonly kind: 'tech-tabs'; readonly tabs: readonly TechTab[] }
  | { readonly kind: 'none' };

export type Tier = 'featured' | 'spotlight';

export interface StackGroup {
  readonly label: LocalizedString;
  readonly items: readonly string[];
}

export interface EngineeringHighlight {
  readonly title: LocalizedString;
  readonly body: LocalizedString;
  readonly evidence: Evidence;
}

export type ScreenshotSurface = 'light' | 'dark';

export interface GalleryImage {
  readonly assetId: string;
  readonly caption: LocalizedString;
  readonly sourcePath: string;
  readonly role: 'cover' | 'gallery';
  readonly surface: ScreenshotSurface;
  readonly priority?: 'P1' | 'P2';
}

export interface ProjectDoc {
  readonly label: LocalizedString;
  readonly href: string;
}

export interface AssistantHints {
  readonly triggers: {
    readonly en: readonly string[];
    readonly ar: readonly string[];
  };
}

export type SchematicTone = 'default' | 'accent' | 'accent-2' | 'danger';

export interface SchematicNode {
  readonly id: string;
  readonly label: string;
  readonly sublabel: string;
  readonly col: number;
  readonly row: 0 | 1;
  readonly tone?: SchematicTone;
}

export interface SchematicEdge {
  readonly from: string;
  readonly to: string;
  readonly tone?: SchematicTone;
}

export interface CardSchematic {
  readonly ariaLabel: LocalizedString;
  readonly headerLeft: string;
  readonly headerRight: string;
  readonly lanes?: readonly [string, string];
  readonly nodes: readonly SchematicNode[];
  readonly edges: readonly SchematicEdge[];
  readonly footerLeft?: string;
  readonly footerRight?: string;
  readonly evidence: readonly Evidence[];
}

export interface Project {
  readonly slug: string;
  readonly tier: Tier;
  readonly title: LocalizedString;
  readonly archetype: LocalizedString;
  readonly period?: LocalizedString;
  readonly rank: Readonly<Record<Audience, number>>;
  readonly lifecycle: readonly LifecycleStage[];
  readonly framing: Readonly<Record<Audience, Framing>>;
  readonly metrics: readonly Metric[];
  readonly stack: readonly StackGroup[];
  readonly engineeringHighlights: readonly EngineeringHighlight[];
  readonly explorer: ProjectExplorer;
  readonly cardVisual: 'schematic' | 'screenshot' | 'kpi';
  readonly schematic?: CardSchematic;
  readonly gallery: readonly GalleryImage[];
  readonly docs?: readonly ProjectDoc[];
  readonly sidenote?: Readonly<Record<Audience, LocalizedString>>;
  readonly assistantHints?: AssistantHints;
}

export interface Certification {
  readonly issuer: LocalizedString;
  readonly program: LocalizedString;
  readonly period: string;
  readonly topics: readonly string[];
  readonly evidence: Extract<Evidence, { kind: 'resume' }>;
}

export interface Profile {
  readonly name: LocalizedString;
  readonly location: LocalizedString;
  readonly identity: Readonly<Record<Audience, LocalizedString>>;
  readonly education: {
    readonly institution: LocalizedString;
    readonly degree: LocalizedString;
    readonly graduation: '2028';
  };
  readonly certifications: readonly Certification[];
}

export interface LifecycleStageSpec {
  readonly id: LifecycleStage;
  readonly label: LocalizedString;
  readonly summary: LocalizedString;
}

export interface CuratedAsset {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly blurDataURL: string;
}
