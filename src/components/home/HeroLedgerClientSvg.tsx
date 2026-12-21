'use client';

import { CLIENT_LEDGER, type LedgerEntry } from '@/content/hero-ledger';
import { useApp, useDict, useT } from '@/context/hooks';
import {
  LEDGER_SVG_W,
  handleLedgerActivateKey,
  ledgerCurve,
  ledgerStroke,
  ledgerX,
} from '@/lib/ledger-svg';

export interface HeroLedgerClientSvgProps {
  readonly activeEntry: LedgerEntry;
  readonly onSelect: (entry: LedgerEntry) => void;
}

export function HeroLedgerClientSvg({ activeEntry, onSelect }: HeroLedgerClientSvgProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const isRtl = prefs.dir === 'rtl';
  const startAnchor = isRtl ? 'end' : 'start';
  const { master, identified, unknown } = CLIENT_LEDGER;
  const rows: readonly { readonly entry: LedgerEntry; readonly y: number }[] = [
    { entry: identified, y: 42 },
    { entry: unknown, y: 112 },
  ];

  return (
    <svg
      viewBox={`0 0 ${LEDGER_SVG_W} 152`}
      direction="ltr"
      role="img"
      aria-label={dict.hero.ledgerAriaClient}
      className="w-full overflow-visible select-none"
    >
      {rows.map(({ entry, y }, idx) => {
        const active = activeEntry.id === entry.id;
        return (
          <path
            key={entry.id}
            d={ledgerCurve(236, 76, 404, y, isRtl)}
            pathLength={1}
            fill="none"
            stroke={entry.tone === 'neutral' ? 'var(--fg-muted)' : ledgerStroke(entry.tone)}
            strokeOpacity={entry.tone === 'neutral' ? (active ? 0.95 : 0.72) : 1}
            strokeWidth={active ? 2.4 : 1.85}
            strokeLinecap="round"
            className="ledger-branch-path"
            style={{ animationDelay: `${80 + idx * 110}ms` }}
          />
        );
      })}

      <g
        role="button"
        tabIndex={0}
        onMouseEnter={() => onSelect(master)}
        onFocus={() => onSelect(master)}
        onClick={() => onSelect(master)}
        onKeyDown={(e) => handleLedgerActivateKey(e, () => onSelect(master))}
        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
      >
        <text
          x={ledgerX(8, isRtl)}
          y={70}
          textAnchor={startAnchor}
          fill="var(--fg)"
          fontSize="26"
          fontWeight="600"
          fontFamily="var(--font-plex-mono)"
        >
          {master.value}
        </text>
        <text
          x={ledgerX(8, isRtl)}
          y={94}
          textAnchor={startAnchor}
          fill="var(--fg-muted)"
          fontSize="13"
          fontFamily="var(--font-active)"
        >
          {t(master.label)}
        </text>
      </g>

      {rows.map(({ entry, y }) => {
        const active = activeEntry.id === entry.id;
        const isNeutral = entry.tone === 'neutral';
        const valueColor = isNeutral ? 'var(--fg-muted)' : 'var(--accent-text)';
        const dotColor = isNeutral ? 'var(--fg-muted)' : 'var(--accent)';

        return (
          <g
            key={entry.id}
            role="button"
            tabIndex={0}
            onMouseEnter={() => onSelect(entry)}
            onFocus={() => onSelect(entry)}
            onClick={() => onSelect(entry)}
            onKeyDown={(e) => handleLedgerActivateKey(e, () => onSelect(entry))}
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
          >
            <circle cx={ledgerX(404, isRtl)} cy={y} r={active ? 4.5 : 3.25} fill={dotColor} />
            <text
              x={ledgerX(420, isRtl)}
              y={y - 2}
              textAnchor={startAnchor}
              fill={active && isNeutral ? 'var(--fg)' : valueColor}
              fontSize="19"
              fontWeight="600"
              fontFamily="var(--font-plex-mono)"
            >
              {entry.value}
            </text>
            <text
              x={ledgerX(420, isRtl)}
              y={y + 16}
              textAnchor={startAnchor}
              fill={active ? 'var(--fg)' : 'var(--fg-muted)'}
              fontSize="12.5"
              fontFamily="var(--font-active)"
            >
              {t(entry.label)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
