"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

const data = [
  { name: "John", solved: 145 },
  { name: "Alex", solved: 112 },
  { name: "Sam", solved: 86 },
  { name: "Emma", solved: 74 },
];

export function AgentPerformanceChart() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-6">Top Agent Performance</h3>
      <div className="flex-1 min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
            <XAxis type="number" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ fill: '#27272a' }}
              contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#e4e4e7" }}
            />
            <Bar dataKey="solved" radius={[0, 4, 4, 0]} barSize={24}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#3f3f46'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
