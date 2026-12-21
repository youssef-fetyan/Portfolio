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

export interface BarChartViewProps {
  readonly data: readonly GroupedDatum[];
  readonly measures: readonly string[];
  readonly format: MetricFormat;
  readonly dangerKeys?: readonly string[];
}

const SERIES_COLORS = ['var(--accent)', 'var(--accent-2)', 'var(--danger)'] as const;

export function BarChartView({ data, measures, format, dangerKeys }: BarChartViewProps) {
  const chartData = data.map((d) => ({
    group: d.group,
    ...d.values,
  }));

  const singleMeasure = measures.length === 1;

  return (
    <Ltr className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 12, left: 4, bottom: 8 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="group"
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--line)' }}
            interval={0}
          />
          <YAxis
            tick={{ fill: 'var(--fg-subtle)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={56}
            tickFormatter={(v: number) =>
              format === 'percent' ? `${v}%` : v.toLocaleString('en-US')
            }
          />
          <Tooltip
            cursor={{ fill: 'var(--surface-hover)', opacity: 0.6 }}
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(value) => formatBiValue(toNumericTooltipValue(value), format)}
          />
          {measures.map((measure, idx) => {
            const fill = SERIES_COLORS[idx % SERIES_COLORS.length] ?? 'var(--accent)';
            return (
              <Bar
                key={measure}
                dataKey={measure}
                fill={fill}
                radius={[4, 4, 0, 0]}
                maxBarSize={44}
                isAnimationActive={false}
              >
                {singleMeasure
                  ? chartData.map((entry) => {
                      const isDanger = dangerKeys?.includes(entry.group);
                      return (
                        <Cell
                          key={entry.group}
                          fill={isDanger ? 'var(--danger)' : fill}
                        />
                      );
                    })
                  : null}
              </Bar>
            );
          })}
        </BarChart>
      </ResponsiveContainer>
    </Ltr>
  );
}
