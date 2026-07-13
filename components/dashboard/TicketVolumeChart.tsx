"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", open: 120, closed: 90, escalated: 10 },
  { name: "Tue", open: 132, closed: 110, escalated: 15 },
  { name: "Wed", open: 101, closed: 130, escalated: 12 },
  { name: "Thu", open: 150, closed: 140, escalated: 20 },
  { name: "Fri", open: 190, closed: 170, escalated: 25 },
  { name: "Sat", open: 90, closed: 80, escalated: 5 },
  { name: "Sun", open: 70, closed: 60, escalated: 2 },
];

export function TicketVolumeChart() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-6">Ticket Volume Trend</h3>
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorClosed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorOpen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#e4e4e7" }}
              itemStyle={{ color: "#e4e4e7" }}
            />
            <Area
              type="monotone"
              dataKey="closed"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorClosed)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="open"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorOpen)"
              stackId="2"
            />
            <Area
              type="monotone"
              dataKey="escalated"
              stroke="#f43f5e"
              fillOpacity={0.3}
              fill="#f43f5e"
              stackId="3"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
