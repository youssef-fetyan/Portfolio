'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatBiValue, type GroupedDatum } from '@/lib/bi-engine';
import { Ltr } from '@/components/primitives/Ltr';
import type { MetricFormat } from '@/types/content';
import { CHART_TOOLTIP_STYLE, toNumericTooltipValue } from './tooltip-style';

export interface TrendAreaProps {
  readonly data: readonly GroupedDatum[];
  readonly measures: readonly string[];
  readonly format: MetricFormat;
}

const SERIES_COLORS = ['var(--accent)', 'var(--accent-2)', 'var(--danger)'] as const;

export function TrendArea({ data, measures, format }: TrendAreaProps) {
  const chartData = data.map((d) => ({
    group: d.group,
    ...d.values,
  }));

  return (
    <Ltr className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 4, bottom: 4 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="group"
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--line)' }}
            minTickGap={24}
          />
          <YAxis
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={64}
            tickFormatter={(v: number) =>
              format === 'gbp'
                ? `£${Math.round(v / 1000)}k`
                : format === 'brl'
                  ? `R$${Math.round(v / 1000)}k`
                  : v.toLocaleString('en-US')
            }
          />
          <Tooltip
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(value) => formatBiValue(toNumericTooltipValue(value), format)}
          />
          {measures.map((measure, idx) => {
            const color = SERIES_COLORS[idx % SERIES_COLORS.length] ?? 'var(--accent)';
            return (
              <Area
                key={measure}
                type="monotone"
                dataKey={measure}
                stroke={color}
                strokeWidth={2}
                fill={color}
                fillOpacity={idx === 0 ? 0.16 : 0.08}
                isAnimationActive={false}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </Ltr>
  );
}
