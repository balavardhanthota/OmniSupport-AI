"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
    Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const data = [
  { name: "Support Queue", waiting: 45, inProgress: 82, escalated: 15 }
];

export function QueueStatus() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-6">Queue Status</h3>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" hide />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#e4e4e7" }}
            />
            <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
            <Bar dataKey="waiting" stackId="a" fill="#f59e0b" name="Waiting (45)" radius={[4, 0, 0, 4]} />
            <Bar dataKey="inProgress" stackId="a" fill="#3b82f6" name="In Progress (82)" />
            <Bar dataKey="escalated" stackId="a" fill="#f43f5e" name="Escalated (15)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
