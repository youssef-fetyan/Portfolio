'use client';

import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { useDict } from '@/context/hooks';
import type { GroupedDatum } from '@/lib/bi-engine';
import { Ltr } from '@/components/primitives/Ltr';
import { CHART_TOOLTIP_STYLE, toNumericTooltipValue } from './tooltip-style';

export interface ScatterBubbleProps {
  readonly data: readonly GroupedDatum[];
  readonly measures: readonly string[];
}

export function ScatterBubble({ data, measures }: ScatterBubbleProps) {
  const dict = useDict();
  const xKey = measures[0] ?? 'customers';
  const yKey = measures[1] ?? 'repeatRatePct';
  const zKey = measures[2] ?? 'avgFirstBasket';

  const points = data.map((d) => ({
    name: d.group,
    x: d.values[xKey] ?? 0,
    y: d.values[yKey] ?? 0,
    z: d.values[zKey] ?? 100,
  }));

  return (
    <Ltr className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 12, right: 16, bottom: 12, left: 4 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="x"
            name={xKey}
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--line)' }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name={yKey}
            unit="%"
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={48}
          />
          <ZAxis type="number" dataKey="z" range={[45, 220]} />
          <Tooltip
            cursor={{ strokeDasharray: '3 3', stroke: 'var(--line-strong)' }}
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(val, name) => {
              const num = toNumericTooltipValue(val) ?? 0;
              if (name === yKey) return [`${num.toFixed(2)}%`, dict.bi.scatterRepeatRate];
              if (name === xKey) return [num.toLocaleString('en-US'), dict.bi.scatterCustomers];
              return [num.toLocaleString('en-US'), String(name)];
            }}
            labelFormatter={(_, payload) => {
              const first = payload?.[0]?.payload as { readonly name?: string } | undefined;
              return first?.name ?? '';
            }}
          />
          <Scatter data={points} fill="var(--accent)" fillOpacity={0.8} isAnimationActive={false} />
        </ScatterChart>
      </ResponsiveContainer>
    </Ltr>
  );
}
