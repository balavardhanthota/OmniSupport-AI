"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const data = [
  { time: "00:00", avgResolution: 4.5 },
  { time: "04:00", avgResolution: 3.2 },
  { time: "08:00", avgResolution: 2.1 },
  { time: "12:00", avgResolution: 1.8 },
  { time: "16:00", avgResolution: 2.5 },
  { time: "20:00", avgResolution: 3.8 },
  { time: "23:59", avgResolution: 4.1 },
];

export function SLAPerformanceChart() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-6">SLA Performance (Mins)</h3>
      <div className="flex-1 min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#e4e4e7" }}
            />
            <ReferenceLine y={3.0} label={{ position: 'insideTopLeft', value: 'Target SLA', fill: '#fbbf24', fontSize: 12 }} stroke="#fbbf24" strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="avgResolution"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={{ r: 4, fill: "#8b5cf6", strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
