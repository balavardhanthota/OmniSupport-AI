"use client";

import { AlertOctagon } from "lucide-react";

const data = [
  { label: "Critical", value: 12, color: "bg-rose-500", text: "text-rose-100" },
  { label: "High", value: 28, color: "bg-orange-500", text: "text-orange-100" },
  { label: "Medium", value: 45, color: "bg-amber-500", text: "text-amber-100" },
  { label: "Low", value: 15, color: "bg-emerald-500", text: "text-emerald-100" },
];

export function TicketPriorityDistribution() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white flex items-center gap-2 mb-6">
        <AlertOctagon className="w-5 h-5 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" /> Ticket Priority
      </h3>
      
      <div className="flex-1 flex flex-col justify-center space-y-4">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 w-16">{item.label}</span>
            <div className="flex-1 h-6 bg-zinc-100 dark:bg-zinc-800 rounded flex items-center">
              <div 
                className={`h-full ${item.color} rounded flex items-center justify-end px-2 transition-all duration-1000 ease-out`} 
                style={{ width: `${Math.max(item.value, 8)}%` }}
              >
                <span className={`text-xs font-bold ${item.text}`}>{item.value}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
