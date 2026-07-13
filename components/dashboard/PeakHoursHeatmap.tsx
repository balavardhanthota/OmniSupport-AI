"use client";

import { Calendar } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const hours = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM"];
const map = [
  ["🟢", "🟢", "🟡", "🔴", "🔴"],
  ["🟢", "🟡", "🔴", "🔴", "🔴"],
  ["🟢", "🟢", "🟡", "🟡", "🟢"],
  ["🟢", "🟢", "🟢", "🟡", "🟢"],
  ["🟢", "🟡", "🟡", "🟡", "🟢"],
];

export function PeakHoursHeatmap() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white flex items-center gap-2 mb-6">
        <Calendar className="w-5 h-5 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" /> Peak Hours Heatmap
      </h3>
      
      <div className="flex-1 flex items-center justify-center">
        <table className="w-full text-center">
          <thead>
            <tr>
              <th className="p-2 text-xs font-medium text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500"></th>
              {days.map(d => <th key={d} className="p-2 text-xs font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {hours.map((h, i) => (
              <tr key={h}>
                <td className="p-2 text-xs font-medium text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 text-right pr-4">{h}</td>
                {map[i].map((status, j) => (
                  <td key={j} className="p-2">
                    <span className="text-sm opacity-80 hover:opacity-100 transition-opacity cursor-help" title={`Traffic level: ${status === '🔴' ? 'High' : status === '🟡' ? 'Medium' : 'Low'}`}>
                      {status}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
