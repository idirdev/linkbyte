"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { ChartDataPoint, LinkStats } from "@/lib/types";
import { formatUrl, formatNumber } from "@/lib/utils";

interface ClickChartProps {
  links: LinkStats[];
  /** Max number of links to show in the chart (top N by clicks) */
  maxItems?: number;
}

/**
 * Custom tooltip for the bar chart.
 */
function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartDataPoint }>;
}) {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0].payload;

  return (
    <div className="rounded-lg border border-surface-400 bg-surface-50 px-4 py-3 shadow-xl">
      <p className="text-sm font-semibold text-white">{data.name}</p>
      <p className="mt-1 text-xs text-slate-400">{formatUrl(data.url, 50)}</p>
      <div className="mt-2 flex items-center gap-1.5">
        <div className="h-2.5 w-2.5 rounded-full bg-brand-400" />
        <span className="text-sm font-medium text-brand-400">
          {formatNumber(data.clicks)} click{data.clicks !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}

/**
 * Gradient colors for bars.
 */
const barColors = [
  "#6366f1", // brand-500
  "#8b5cf6", // accent-500
  "#a78bfa", // accent-400
  "#818cf8", // brand-400
  "#7c3aed", // accent-600
  "#6d28d9", // accent-700
  "#4f46e5", // brand-600
  "#c4b5fd", // accent-200
  "#a5b4fc", // brand-300
  "#4338ca", // brand-700
];

export default function ClickChart({ links, maxItems = 10 }: ClickChartProps) {
  // Sort by clicks (descending) and take top N
  const topLinks = [...links]
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, maxItems);

  const chartData: ChartDataPoint[] = topLinks.map((link) => ({
    name: link.code,
    clicks: link.clicks,
    url: link.originalUrl,
  }));

  if (chartData.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-center">
        <svg
          className="mb-4 h-16 w-16 text-surface-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
        <p className="text-slate-400">No click data to display yet.</p>
        <p className="mt-1 text-xs text-slate-500">
          Click data will appear here once your links get some traffic.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">
            Clicks by Link
          </h3>
          <p className="text-xs text-slate-500">
            Top {Math.min(maxItems, chartData.length)} links by total clicks
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-surface-200 px-3 py-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-brand-500" />
          <span className="text-xs text-slate-400">Total clicks</span>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
            barCategoryGap="20%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              opacity={0.3}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={{ stroke: "#334155" }}
              tickLine={false}
              dy={8}
            />
            <YAxis
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-8}
              allowDecimals={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(99, 102, 241, 0.05)" }}
            />
            <Bar dataKey="clicks" radius={[6, 6, 0, 0]} maxBarSize={60}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={barColors[index % barColors.length]}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
