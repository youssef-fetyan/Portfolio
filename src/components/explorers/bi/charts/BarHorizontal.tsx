'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatBiValue, type GroupedDatum } from '@/lib/bi-engine';
import { Ltr } from '@/components/primitives/Ltr';
import type { MetricFormat } from '@/types/content';
import { CHART_TOOLTIP_STYLE, toNumericTooltipValue } from './tooltip-style';

export interface BarHorizontalProps {
  readonly data: readonly GroupedDatum[];
  readonly measures: readonly string[];
  readonly format: MetricFormat;
  readonly dangerKeys?: readonly string[];
}

export function BarHorizontal({ data, measures, format, dangerKeys }: BarHorizontalProps) {
  const primary = measures[0] ?? 'value';
  const sorted = [...data]
    .sort((a, b) => (b.values[primary] ?? 0) - (a.values[primary] ?? 0))
    .slice(0, 10);

  const chartData = sorted.map((d) => ({
    group: d.group,
    value: d.values[primary] ?? 0,
  }));

  const height = Math.max(220, chartData.length * 30 + 30);

  return (
    <Ltr className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 6, right: 16, left: 4, bottom: 6 }}
        >
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--line)' }}
            tickFormatter={(v: number) =>
              format === 'percent'
                ? `${v}%`
                : v >= 100000
                  ? `${Math.round(v / 1000)}k`
                  : v.toLocaleString('en-US')
            }
          />
          <YAxis
            type="category"
            dataKey="group"
            width={136}
            tick={{ fill: 'var(--fg-muted)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: 'var(--surface-hover)', opacity: 0.6 }}
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(value) => formatBiValue(toNumericTooltipValue(value), format)}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={20} isAnimationActive={false}>
            {chartData.map((entry) => (
              <Cell
                key={entry.group}
                fill={dangerKeys?.includes(entry.group) ? 'var(--danger)' : 'var(--accent)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Ltr>
  );
}
