"use client";

import { CheckCircle2, User, ServerOff, Bot } from "lucide-react";
import Link from "next/link";

const ACTIVITIES = [
  { id: 1, type: 'assignment', text: 'Ticket #1021 assigned', time: 'Just now', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { id: 2, type: 'chat', text: 'User joined chat', time: '2m ago', icon: User, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { id: 3, type: 'system', text: 'VPN server offline', time: '5m ago', icon: ServerOff, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  { id: 4, type: 'resolved', text: 'Ticket resolved', time: '12m ago', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { id: 5, type: 'ai', text: 'AI suggestion approved', time: '15m ago', icon: Bot, color: 'text-blue-400', bg: 'bg-blue-500/10' },
];

export function LiveActivityFeed() {
  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-zinc-950 dark:text-white flex items-center gap-2">
          Live Activity Feed
        </h3>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
      </div>
      
      <div className="flex-1 space-y-4">
        {ACTIVITIES.map((activity) => {
          const Icon = activity.icon;
          return (
            <Link href={activity.type === 'ai' ? '/history/ai-agent' : '/chat'} key={activity.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 transition-colors border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800 group">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activity.bg}`}>
                <Icon className={`w-5 h-5 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 truncate group-hover:text-zinc-950 dark:hover:text-white transition-colors">{activity.text}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{activity.time}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
