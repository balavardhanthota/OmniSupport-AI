"use client";

import { Globe2 } from "lucide-react";

const SERVERS = [
  { region: "India", status: "Healthy", color: "bg-emerald-500", text: "text-emerald-400" },
  { region: "Singapore", status: "Healthy", color: "bg-emerald-500", text: "text-emerald-400" },
  { region: "Germany", status: "High Load", color: "bg-amber-500", text: "text-amber-400" },
  { region: "USA", status: "Down", color: "bg-rose-500", text: "text-rose-400" },
  { region: "Japan", status: "Healthy", color: "bg-emerald-500", text: "text-emerald-400" },
];

export function VPNHealthMap() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white flex items-center gap-2 mb-6">
        <Globe2 className="w-5 h-5 text-blue-400" /> VPN Health Map
      </h3>
      
      <div className="flex-1 space-y-3">
        {SERVERS.map((server, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100/50 dark:border-zinc-800/50 hover:border-zinc-800 dark:hover:border-zinc-200 dark:dark:hover:border-zinc-200 dark:dark:dark:hover:border-zinc-700 transition-colors">
            <span className="text-sm font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">{server.region}</span>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${server.color} ${server.status !== 'Down' ? 'animate-pulse' : ''}`} />
              <span className={`text-xs font-semibold ${server.text}`}>{server.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
