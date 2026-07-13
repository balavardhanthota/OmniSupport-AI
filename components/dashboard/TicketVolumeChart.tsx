"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import MOCK_HISTORY from "@/lib/data/mock-history.json";

type ChartData = {
  name: string;
  volume: number;
  flagged: number;
  resolved: number;
  flaggedUsers: Record<string, number>;
};

const getInitialData = (): ChartData[] => [
  { name: "Mon", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Tue", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Wed", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Thu", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Fri", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Sat", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
  { name: "Sun", volume: 0, flagged: 0, resolved: 0, flaggedUsers: {} },
];

export function TicketVolumeChart() {
  const [chartData, setChartData] = useState<ChartData[]>(getInitialData());

  useEffect(() => {
    // 1. Gather all base chats from MOCK_HISTORY
    let allChats = [...MOCK_HISTORY];

    // 2. Load stored AI training history if available
    const storedHistory = localStorage.getItem("ai_training_history");
    if (storedHistory) {
      try {
        const parsedStored = JSON.parse(storedHistory);
        // Merge or overwrite MOCK_HISTORY with stored data based on ID
        const storedMap = new Map(parsedStored.map((c: any) => [c.id, c]));
        allChats = allChats.map(c => storedMap.has(c.id) ? storedMap.get(c.id) : c);
        // Add any new chats not in MOCK_HISTORY
        const mockMap = new Map(MOCK_HISTORY.map(c => [c.id, c]));
        parsedStored.forEach((c: any) => {
          if (!mockMap.has(c.id)) allChats.push(c);
        });
      } catch (e) {
        console.error("Failed to parse ai_training_history", e);
      }
    }

    // 3. Load submitted/resolved flags
    const storedResolved = localStorage.getItem("training_submitted");
    const resolvedIds = new Set();
    if (storedResolved) {
      try {
        const parsedResolved = JSON.parse(storedResolved);
        Object.keys(parsedResolved).forEach(id => resolvedIds.add(id));
      } catch(e) {}
    }

    // 4. Bucket data by day of week
    const newChartData = getInitialData();
    
    allChats.forEach(chat => {
      const date = new Date(chat.date);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' }); // "Mon", "Tue", etc.
      
      const bucket = newChartData.find(d => d.name === dayName);
      if (bucket) {
        bucket.volume += 1;
        
        const hasFlagged = chat.messages?.some((m: any) => m.flagged);
        if (hasFlagged) {
          bucket.flagged += 1;
          const user = chat.userName || chat.user || "Unknown";
          bucket.flaggedUsers[user] = (bucket.flaggedUsers[user] || 0) + 1;
        }
        
        if (resolvedIds.has(chat.id)) bucket.resolved += 1;
      }
    });

    setChartData(newChartData);
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm shadow-xl z-50 min-w-[180px]">
          <p className="font-semibold text-white mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-zinc-300 flex justify-between">Total Volume: <span className="text-blue-400 font-medium">{data.volume}</span></p>
            <p className="text-zinc-300 flex justify-between">Resolved: <span className="text-emerald-400 font-medium">{data.resolved}</span></p>
            <p className="text-zinc-300 flex justify-between mb-2">Flagged: <span className="text-rose-400 font-medium">{data.flagged}</span></p>
            {Object.keys(data.flaggedUsers).length > 0 && (
              <div className="mt-3 pt-3 border-t border-zinc-800/80">
                <p className="text-xs text-zinc-500 mb-2">Flagged Users (Last 30 Days)</p>
                {Object.entries(data.flaggedUsers).map(([user, count]) => (
                  <p key={user} className="text-xs text-zinc-300 flex justify-between items-center mb-1">
                    <span>{user}</span>
                    <span className="text-rose-400 bg-rose-400/10 px-1.5 py-0.5 rounded font-medium">{count as number}</span>
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-6">AI Training & Flagged Users Trend</h3>
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="volume"
              name="Total Volume"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorVolume)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="resolved"
              name="Resolved"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorResolved)"
              stackId="2"
            />
            <Area
              type="monotone"
              dataKey="flagged"
              name="Flagged"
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
