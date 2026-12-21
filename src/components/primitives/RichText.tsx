import { Fragment, type ReactNode } from 'react';
import { Term } from './Term';

export interface RichTextProps {
  readonly text: string;
  readonly variant?: 'prose' | 'display';
  readonly className?: string;
  readonly termClassName?: string;
}

/**
 * Ensures clean whitespace between standalone Arabic conjunction "و" and
 * immediately adjacent inline technical tokens (`Token` or Latin script),
 * e.g. `SQL Server و` + `` `SSIS` `` -> `SQL Server و SSIS`.
 */
export function normalizeRichTextSpacing(text: string): string {
  return text.replace(/(^|[\s،(])و(?=`[^`]+`|[A-Za-z])/g, '$1و ');
}

const TRAILING_PUNCT_RE = /^([.,:;!?،؛)]+)(.*)$/s;
const CRON_EXPR_RE = /^[\d*/,-]+(?:\s+[\d*/,-]+){4}$/;

export function isAtomicCodeToken(inner: string): boolean {
  return CRON_EXPR_RE.test(inner) || (!inner.includes(' ') && inner.length <= 36);
}

export function RichText({
  text,
  variant = 'prose',
  className,
  termClassName,
}: RichTextProps) {
  const normalized = normalizeRichTextSpacing(text);
  const segments = normalized.split(/(`[^`]+`)/g);
  const nodes: ReactNode[] = [];

  for (let index = 0; index < segments.length; index++) {
    const segment = segments[index];
    if (!segment) continue;

    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      const inner = segment.slice(1, -1);
      const shouldNowrap = variant === 'display' || isAtomicCodeToken(inner);
      const nextSegment = segments[index + 1];
      const punctMatch =
        nextSegment && !nextSegment.startsWith('`')
          ? TRAILING_PUNCT_RE.exec(nextSegment)
          : null;

      if (punctMatch && punctMatch[1]) {
        const punct = punctMatch[1];
        const rest = punctMatch[2] ?? '';
        nodes.push(
          <span key={index} className={shouldNowrap ? 'whitespace-nowrap' : undefined}>
            <Term
              variant={variant}
              nowrap={shouldNowrap}
              {...(termClassName !== undefined ? { className: termClassName } : {})}
            >
              {inner}
            </Term>
            {punct}
          </span>,
        );
        if (rest.length > 0) {
          nodes.push(<Fragment key={`${index}-rest`}>{rest}</Fragment>);
        }
        index += 1;
        continue;
      }

      nodes.push(
        <Term
          key={index}
          variant={variant}
          nowrap={shouldNowrap}
          {...(termClassName !== undefined ? { className: termClassName } : {})}
        >
          {inner}
        </Term>,
      );
      continue;
    }

    nodes.push(<Fragment key={index}>{segment}</Fragment>);
  }

  return <span className={className}>{nodes}</span>;
}
