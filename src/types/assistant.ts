import type { CaseTab, Locale, LocalizedString, Mode } from './app';
import type { Audience } from './content';

export type Intent =
  | 'project_overview'
  | 'tech_experience'
  | 'metric_lookup'
  | 'compare_projects'
  | 'data_quality'
  | 'education'
  | 'certifications'
  | 'contact'
  | 'services'
  | 'fallback';

export type AssistantAction =
  | { readonly type: 'open-case'; readonly slug: string; readonly tab?: CaseTab }
  | { readonly type: 'copy-email' }
  | { readonly type: 'open-link'; readonly linkKey: string }
  | { readonly type: 'switch-mode'; readonly mode: Mode };

export interface KnowledgeEntry {
  readonly id: string;
  readonly intent: Intent;
  readonly projectSlug?: string;
  readonly triggers: {
    readonly en: readonly string[];
    readonly ar: readonly string[];
  };
  readonly entities: readonly string[];
  readonly answer: LocalizedString;
  readonly metricIds: readonly string[];
  readonly actions: readonly AssistantAction[];
  readonly audience?: Audience;
}

export interface AssistantReply {
  readonly text: LocalizedString;
  readonly metricIds: readonly string[];
  readonly actions: readonly AssistantAction[];
  readonly confidence: number;
  readonly source: 'local' | 'gemini';
}

export interface AssistantContext {
  readonly lang: Locale;
  readonly mode: Mode;
  readonly history: readonly { readonly role: 'user' | 'assistant'; readonly text: string }[];
}

export interface AssistantProvider {
  readonly id: 'local' | 'gemini';
  ask(q: string, ctx: AssistantContext): Promise<AssistantReply>;
}
