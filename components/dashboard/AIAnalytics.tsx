"use client";

import { BrainCircuit } from "lucide-react";
import Link from "next/link";

const data = [
  { label: "Accepted", value: 82, color: "bg-indigo-500" },
  { label: "Edited", value: 12, color: "bg-indigo-400/50" },
  { label: "Rejected", value: 6, color: "bg-zinc-200 dark:bg-zinc-700" },
];

export function AIAnalytics() {
  return (
    <Link href="/history/ai-agent" className="block h-full group">
      <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 group-hover:border-indigo-500/50 rounded-2xl p-6 h-full flex flex-col transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-zinc-950 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-indigo-400 group-hover:animate-pulse" /> AI Analytics
          </h3>
          <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">Human-in-Loop</span>
        </div>
        
        <div className="flex-1 flex flex-col justify-center space-y-5">
          {data.map((item, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 font-medium">{item.label}</span>
                <span className="text-zinc-950 dark:text-white font-bold">{item.value}%</span>
              </div>
              <div className="h-2.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${item.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
