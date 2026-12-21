'use client';

import { RECRUITER_LEDGER, type LedgerEntry } from '@/content/hero-ledger';
import { useApp, useDict, useT } from '@/context/hooks';
import {
  LEDGER_SVG_W,
  handleLedgerActivateKey,
  ledgerCurve,
  ledgerX,
} from '@/lib/ledger-svg';

export interface HeroLedgerRecruiterSvgProps {
  readonly activeEntry: LedgerEntry;
  readonly onSelect: (entry: LedgerEntry) => void;
}

const REASON_YS = [86, 114, 142, 170, 198, 226] as const;

export function HeroLedgerRecruiterSvg({ activeEntry, onSelect }: HeroLedgerRecruiterSvgProps) {
  const { prefs } = useApp();
  const dict = useDict();
  const t = useT();

  const isRtl = prefs.dir === 'rtl';
  const startAnchor = isRtl ? 'end' : 'start';
  const endAnchor = isRtl ? 'start' : 'end';
  const { master, kept, rejected, reasons } = RECRUITER_LEDGER;

  return (
    <svg
      viewBox={`0 0 ${LEDGER_SVG_W} 248`}
      direction="ltr"
      role="img"
      aria-label={dict.hero.ledgerAriaRecruiter}
      className="w-full overflow-visible select-none"
    >
      <path
        d={ledgerCurve(150, 74, 302, 36, isRtl)}
        pathLength={1}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={activeEntry.id === kept.id ? 2.6 : 1.95}
        strokeLinecap="round"
        className="ledger-branch-path"
        style={{ animationDelay: '60ms' }}
      />
      <path
        d={ledgerCurve(150, 74, 302, 144, isRtl)}
        pathLength={1}
        fill="none"
        stroke="var(--danger)"
        strokeWidth={activeEntry.id === rejected.id ? 2.6 : 1.85}
        strokeLinecap="round"
        className="ledger-branch-path"
        style={{ animationDelay: '140ms' }}
      />

      {reasons.map((reason, idx) => {
        const y = REASON_YS[idx] ?? 144;
        const active = activeEntry.id === reason.id;
        const isZero = reason.tone === 'zero';
        return (
          <path
            key={reason.id}
            d={ledgerCurve(446, 144, 520, y, isRtl)}
            pathLength={isZero ? undefined : 1}
            fill="none"
            stroke={isZero ? 'var(--accent)' : 'var(--danger)'}
            strokeOpacity={active ? 1 : 0.85}
            strokeWidth={active ? 2.05 : 1.4}
            strokeLinecap="round"
            strokeDasharray={isZero ? '3 3' : undefined}
            className={isZero ? 'ledger-branch-fade' : 'ledger-branch-path'}
            style={{ animationDelay: `${260 + idx * 45}ms` }}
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
          x={ledgerX(6, isRtl)}
          y={72}
          textAnchor={startAnchor}
          fill="var(--fg)"
          fontSize="28"
          fontWeight="600"
          fontFamily="var(--font-plex-mono)"
        >
          {master.value}
        </text>
        <text
          x={ledgerX(6, isRtl)}
          y={96}
          textAnchor={startAnchor}
          fill="var(--fg-muted)"
          fontSize="13"
          fontFamily="var(--font-active)"
        >
          {t(master.label)}
        </text>
      </g>

      {[
        { entry: kept, y: 36, color: 'var(--accent-text)' },
        { entry: rejected, y: 144, color: 'var(--danger)' },
      ].map(({ entry, y, color }) => {
        const active = activeEntry.id === entry.id;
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
            <circle cx={ledgerX(302, isRtl)} cy={y} r={active ? 4.5 : 3.25} fill={color} />
            <text
              x={ledgerX(316, isRtl)}
              y={y - 2}
              textAnchor={startAnchor}
              fill={color}
              fontSize="20"
              fontWeight="600"
              fontFamily="var(--font-plex-mono)"
            >
              {entry.value}
            </text>
            <text
              x={ledgerX(316, isRtl)}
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

      {reasons.map((reason, idx) => {
        const y = REASON_YS[idx] ?? 144;
        const active = activeEntry.id === reason.id;
        const isZero = reason.tone === 'zero';
        const leaderStart = 532 + reason.code.length * 7.6 + 8;
        const leaderEnd = 696 - reason.value.length * 7.6 - 8;

        return (
          <g
            key={reason.id}
            role="button"
            tabIndex={0}
            onMouseEnter={() => onSelect(reason)}
            onFocus={() => onSelect(reason)}
            onClick={() => onSelect(reason)}
            onKeyDown={(e) => handleLedgerActivateKey(e, () => onSelect(reason))}
            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
          >
            <text
              x={ledgerX(532, isRtl)}
              y={y + 4}
              textAnchor={startAnchor}
              fill={active ? 'var(--fg)' : isZero ? 'var(--accent-text)' : 'var(--fg-muted)'}
              fontSize="12"
              fontWeight={active || isZero ? '600' : '500'}
              fontFamily="var(--font-plex-mono)"
            >
              {reason.code}
            </text>
            {leaderEnd > leaderStart + 8 ? (
              <line
                x1={ledgerX(leaderStart, isRtl)}
                y1={y + 1}
                x2={ledgerX(leaderEnd, isRtl)}
                y2={y + 1}
                stroke={active ? 'var(--accent)' : 'var(--line-strong)'}
                strokeOpacity={active ? 0.85 : 0.5}
                strokeWidth="1"
                strokeDasharray="2 3"
              />
            ) : null}
            <text
              x={ledgerX(696, isRtl)}
              y={y + 4}
              textAnchor={endAnchor}
              fill={isZero ? 'var(--accent-text)' : 'var(--danger)'}
              fontSize="12.5"
              fontWeight="600"
              fontFamily="var(--font-plex-mono)"
            >
              {reason.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
