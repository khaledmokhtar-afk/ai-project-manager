"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { EffortItem } from "@/lib/types";

const COLORS = [
  "#8f76ff",
  "#4ad3ff",
  "#f472b6",
  "#34d399",
  "#fbbf24",
  "#f87171",
  "#a78bfa",
  "#60a5fa",
];

export function EffortChart({ effort }: { effort: EffortItem[] }) {
  const total = effort.reduce((s, e) => s + e.hours, 0);

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card p-5 md:p-6">
        <div className="flex items-baseline justify-between mb-4">
          <p className="text-sm font-medium">Effort Distribution</p>
          <p className="text-xs text-ink-500">{total}h total</p>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={effort}
                dataKey="hours"
                nameKey="area"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                strokeWidth={0}
              >
                {effort.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "rgba(22,26,34,0.95)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  color: "#eef0f4",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {effort.map((e, i) => (
            <div key={e.area} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full flex-none"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              <span className="text-xs text-ink-300 truncate flex-1">
                {e.area}
              </span>
              <span className="text-xs text-ink-500 tabular-nums">
                {e.hours}h
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5 md:p-6">
        <p className="text-sm font-medium mb-4">Hours per Area</p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={effort}
              layout="vertical"
              margin={{ left: 10, right: 10, top: 4, bottom: 4 }}
            >
              <CartesianGrid stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fill: "#636d83", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="area"
                width={110}
                tick={{ fill: "#b6bdcb", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                contentStyle={{
                  background: "rgba(22,26,34,0.95)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  color: "#eef0f4",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="hours" radius={[4, 4, 4, 4]}>
                {effort.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
