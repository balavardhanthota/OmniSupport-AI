"use client";

import { 
  Activity, 
  Clock, 
  Users, 
  CheckCircle2, 
  AlertTriangle,
  Server,
  Zap,
  Star,
  Ticket,
  MessageSquare
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import MOCK_HISTORY from "@/lib/data/mock-history.json";

import { TicketVolumeChart } from "@/components/dashboard/TicketVolumeChart";
import { SLAPerformanceChart } from "@/components/dashboard/SLAPerformanceChart";
import { TicketCategoriesChart } from "@/components/dashboard/TicketCategoriesChart";
import { AgentPerformanceChart } from "@/components/dashboard/AgentPerformanceChart";
import { CSATTrendChart } from "@/components/dashboard/CSATTrendChart";
import { LiveActivityFeed } from "@/components/dashboard/LiveActivityFeed";
import { VPNHealthMap } from "@/components/dashboard/VPNHealthMap";
import { QueueStatus } from "@/components/dashboard/QueueStatus";
import { PeakHoursHeatmap } from "@/components/dashboard/PeakHoursHeatmap";
import { AIAnalytics } from "@/components/dashboard/AIAnalytics";
import { TicketPriorityDistribution } from "@/components/dashboard/TicketPriorityDistribution";
import { BillingAndPayments } from "@/components/dashboard/enterprise/BillingAndPayments";
import { WorkforceManagement } from "@/components/dashboard/enterprise/WorkforceManagement";

export function AgentDashboard() {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'dashboard';

  const [totalChats, setTotalChats] = useState(0);
  const [totalFlagged, setTotalFlagged] = useState(0);

  useEffect(() => {
    let allChats = [...MOCK_HISTORY];
    const storedHistory = localStorage.getItem("ai_training_history");
    if (storedHistory) {
      try {
        const parsedStored = JSON.parse(storedHistory);
        const storedMap = new Map(parsedStored.map((c: any) => [c.id, c]));
        allChats = allChats.map(c => storedMap.has(c.id) ? storedMap.get(c.id) : c);
        const mockMap = new Map(MOCK_HISTORY.map(c => [c.id, c]));
        parsedStored.forEach((c: any) => {
          if (!mockMap.has(c.id)) allChats.push(c);
        });
      } catch (e) {}
    }
    setTotalChats(allChats.length);
    const flagged = allChats.filter(chat => chat.messages?.some((m: any) => m.flagged)).length;
    setTotalFlagged(flagged);
  }, []);

  if (tab === 'payments') {
    return (
      <div className="flex-1 h-full overflow-y-auto bg-white dark:bg-zinc-950 p-4 md:p-8">
        <div className="max-w-[1600px] mx-auto">
          <BillingAndPayments />
        </div>
      </div>
    );
  }

  if (tab === 'workforce') {
    return (
      <div className="flex-1 h-full overflow-y-auto bg-white dark:bg-zinc-950 p-4 md:p-8">
        <div className="max-w-[1600px] mx-auto">
          <WorkforceManagement />
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 h-full overflow-y-auto bg-white dark:bg-zinc-950 p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-zinc-950 dark:text-white tracking-tight mb-2">Operations Command Center</h1>
            <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">Live system status, workload trends, and agent performance.</p>
          </div>
          <div className="flex items-center gap-3 bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-full px-4 py-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
            <span className="text-sm font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">System Healthy</span>
          </div>
        </div>

        {/* Row 1: KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Resolved Today
              </h3>
            </div>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">124</p>
            <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
              +12% vs yesterday
            </p>
          </div>

          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-400" /> Total AI Chats
              </h3>
            </div>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">{totalChats || 0}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 mt-2">All time total</p>
          </div>

          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" /> Active Queue
              </h3>
            </div>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">8</p>
            <p className="text-xs text-rose-400 mt-2 flex items-center gap-1">
              High volume detected
            </p>
          </div>

          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" /> CSAT Score
              </h3>
            </div>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">4.8</p>
            <div className="flex items-center gap-1 mt-2 text-yellow-500">
              <Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current opacity-30" />
            </div>
          </div>
        </div>

        {/* Row 2: Secondary KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2 mb-4">
              <Ticket className="w-4 h-4 text-indigo-400" /> Total Tickets Today
            </h3>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">284</p>
          </div>
          
          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-rose-400" /> Total Flagged Chats
            </h3>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">{totalFlagged || 0}</p>
          </div>

          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-purple-400" /> AI Assist Usage
            </h3>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">68%</p>
          </div>

          <div className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
            <h3 className="text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 flex items-center gap-2 mb-4">
              <Server className="w-4 h-4 text-emerald-400" /> Agent Online Time
            </h3>
            <p className="text-3xl font-semibold text-zinc-950 dark:text-white">142h</p>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Row 1: Area Chart & Activity */}
          <div className="col-span-12 lg:col-span-8">
            <TicketVolumeChart />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <LiveActivityFeed />
          </div>

          {/* Row 2: Map & Donut */}
          <div className="col-span-12 lg:col-span-6">
            <VPNHealthMap />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <TicketCategoriesChart />
          </div>

          {/* Row 3: Agent & AI */}
          <div className="col-span-12 lg:col-span-6">
            <AgentPerformanceChart />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <AIAnalytics />
          </div>

          {/* Row 4: Queue, CSAT, SLA */}
          <div className="col-span-12 lg:col-span-4">
            <QueueStatus />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <CSATTrendChart />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <SLAPerformanceChart />
          </div>

          {/* Row 5: Priority & Peak Hours */}
          <div className="col-span-12 lg:col-span-6">
            <TicketPriorityDistribution />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <PeakHoursHeatmap />
          </div>

        </div>

      </div>
    </div>
  );
}
