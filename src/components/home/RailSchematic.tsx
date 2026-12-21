'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useApp } from '@/context/hooks';
import { pathFor } from '@/i18n/config';
import { cn } from '@/lib/cn';
import { resolveCardSchematic } from '@/lib/schematic-layout';
import type { Project, SchematicTone } from '@/types/content';

export interface RailSchematicProps {
  readonly project: Project;
}

const TONE_STYLES: Readonly<Record<SchematicTone, { readonly border: string; readonly text: string }>> = {
  default: { border: 'border-line-strong', text: 'text-fg-muted' },
  accent: { border: 'border-accent', text: 'text-accent-text' },
  'accent-2': { border: 'border-accent-2', text: 'text-accent-2' },
  danger: { border: 'border-danger', text: 'text-danger' },
};

function toneStyle(tone: SchematicTone | undefined) {
  return TONE_STYLES[tone ?? 'default'];
}

export function RailSchematic({ project }: RailSchematicProps) {
  const { prefs } = useApp();
  const schematic = resolveCardSchematic(project);
  const topNodes = schematic.nodes.filter((n) => n.row === 0);
  const bottomNodes = schematic.nodes.filter((n) => n.row === 1);

  return (
    <Link
      href={pathFor(prefs.lang, prefs.mode, project.slug)}
      className="group block space-y-3 rounded-[10px] border border-line bg-surface p-3.5 transition-colors duration-150 hover:border-line-strong"
    >
      <div className="flex items-start justify-between gap-2 border-b border-line pb-2.5">
        <div className="min-w-0 space-y-0.5">
          <p className="num truncate text-xs font-medium text-fg">
            <bdi dir="ltr">{schematic.headerLeft}</bdi>
          </p>
          <p className="num text-xs text-accent-text">
            <bdi dir="ltr">{schematic.headerRight}</bdi>
          </p>
        </div>
        <ArrowRight
          size={14}
          strokeWidth={1.6}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-fg-subtle transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-accent-text rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
        />
      </div>

      <div dir="ltr" className="space-y-3">
        <ol className="space-y-1.5">
          {topNodes.map((node) => (
            <li
              key={node.id}
              className={cn(
                'flex items-baseline justify-between gap-2 border-s-2 ps-2.5 text-xs',
                toneStyle(node.tone).border,
              )}
            >
              <span className="num font-medium text-fg">{node.label}</span>
              <span className={cn('truncate text-xs', toneStyle(node.tone).text)}>{node.sublabel}</span>
            </li>
          ))}
        </ol>

        {bottomNodes.length > 0 ? (
          <ol className="space-y-1.5 border-t border-dashed border-line pt-2.5">
            {bottomNodes.map((node) => (
              <li
                key={node.id}
                className={cn(
                  'flex items-baseline justify-between gap-2 border-s-2 ps-2.5 text-xs',
                  toneStyle(node.tone).border,
                )}
              >
                <span className="num font-medium text-fg">{node.label}</span>
                <span className={cn('truncate text-xs', toneStyle(node.tone).text)}>{node.sublabel}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>

      {schematic.footerRight ? (
        <p className="num border-t border-line pt-2 text-xs text-fg-subtle">
          <bdi dir="ltr">{schematic.footerRight}</bdi>
        </p>
      ) : null}
    </Link>
  );
}
