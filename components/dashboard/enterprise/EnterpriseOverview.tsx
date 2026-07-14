import { motion } from "framer-motion";
import { Users, Ticket, Clock, CheckCircle2, AlertTriangle, MessageSquare, ShieldAlert, Building, TrendingUp } from "lucide-react";
import { MOCK_COMPANIES, MOCK_AGENTS, MOCK_QUEUES } from "@/lib/data/mock-enterprise";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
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
export function EnterpriseOverview() {
  const totalCompanies = MOCK_COMPANIES.length;
  const totalAgents = MOCK_AGENTS.length;
  const totalMRR = MOCK_COMPANIES.reduce((acc, c) => acc + parseInt(c.mrr.replace(/[^0-9]/g, '')), 0);
  const totalTicketsOpen = MOCK_COMPANIES.reduce((acc, c) => acc + c.ticketsOpen, 0);
  const totalTicketsClosed = MOCK_COMPANIES.reduce((acc, c) => acc + c.ticketsClosed, 0);
  const avgAgentCsat = (MOCK_COMPANIES.reduce((acc, c) => acc + c.agentCsat, 0) / totalCompanies).toFixed(1);
  const avgBotCsat = (MOCK_COMPANIES.reduce((acc, c) => acc + c.botCsat, 0) / totalCompanies).toFixed(1);
  const totalWaiting = MOCK_QUEUES.reduce((acc, q) => acc + q.waiting, 0);

  // Aggregate historical data across all companies
  const aggregatedHistory = MOCK_COMPANIES[0].history.map((h, i) => {
    return {
      month: h.month,
      volume: MOCK_COMPANIES.reduce((acc, c) => acc + c.history[i].volume, 0),
      sla: Math.round(MOCK_COMPANIES.reduce((acc, c) => acc + c.history[i].sla, 0) / MOCK_COMPANIES.length)
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Super Admin Overview</h2>
          <p className="text-zinc-400 mt-1 text-sm">Global operations across all managed tenant companies.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Healthy
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20">
            Export Report
          </button>
        </div>
      </div>

      {/* Live Queue Monitor */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <div className="md:col-span-2 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-zinc-300 mb-6 flex items-center gap-2">
            <ActivityIcon /> Live Queue Monitor
          </h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
              <p className="text-zinc-500 text-xs mb-1">Waiting Customers</p>
              <div className="text-3xl font-bold text-amber-500">{totalWaiting}</div>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
              <p className="text-zinc-500 text-xs mb-1">In Progress</p>
              <div className="text-3xl font-bold text-blue-500">42</div>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
              <p className="text-zinc-500 text-xs mb-1">Longest Wait</p>
              <div className="text-2xl font-bold text-red-400">8m 12s</div>
            </div>
            <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
              <p className="text-zinc-500 text-xs mb-1">Agents Available</p>
              <div className="text-2xl font-bold text-emerald-500">12</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Clock className="w-4 h-4 text-blue-400" /> Average Wait Time: <span className="font-semibold text-white">1m 42s</span>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="md:col-span-3 grid grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard 
            title="Total Companies" 
            value={totalCompanies} 
            subtitle="Active Tenants" 
            icon={Building} 
            color="purple" 
            href="?tab=companies"
          />
          <MetricCard 
            title="Global Agents" 
            value={totalAgents} 
            subtitle="Across all companies" 
            icon={Users} 
            color="emerald" 
            href="?tab=workforce"
          />
          <MetricCard 
            title="Active Tickets" 
            value={totalTicketsOpen} 
            subtitle="Needs attention" 
            icon={Ticket} 
            color="amber" 
            href="?tab=tickets"
          />
          <MetricCard 
            title="Closed Tickets" 
            value={totalTicketsClosed} 
            subtitle="Historical Volume" 
            icon={CheckCircle2} 
            color="blue" 
            href="?tab=tickets"
          />
          <MetricCard 
            title="Chatbot vs Agent" 
            value={`${avgBotCsat} / ${avgAgentCsat}`} 
            subtitle="Avg CSAT Scores" 
            icon={MessageSquare} 
            color="emerald" 
            href="?tab=analytics"
          />
          <MetricCard 
            title="Global MRR" 
            value={`$${totalMRR.toLocaleString()}`} 
            subtitle="Monthly Recurring Rev" 
            icon={TrendingUp} 
            color="purple" 
            href="?tab=companies"
          />
        </div>
      </motion.div>

      {/* Operations Command Center Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-12 gap-6"
      >
        {/* Row 1: Area Chart & Activity */}
        <div className="col-span-12 lg:col-span-8 group relative">
          <Link href="?tab=tickets" className="absolute top-4 right-4 text-xs font-medium text-blue-400 hover:text-blue-300 z-10 hidden group-hover:block transition-all">View All Tickets →</Link>
          <TicketVolumeChart />
        </div>
        <div className="col-span-12 lg:col-span-4 group relative">
          <Link href="?tab=live-ops" className="absolute top-4 right-4 text-xs font-medium text-blue-400 hover:text-blue-300 z-10 hidden group-hover:block transition-all">View Live Ops →</Link>
          <LiveActivityFeed />
        </div>

        {/* Row 2: Map & Donut */}
        <div className="col-span-12 lg:col-span-6 group relative">
          <VPNHealthMap />
        </div>
        <div className="col-span-12 lg:col-span-6 group relative">
          <TicketCategoriesChart />
        </div>

        {/* Row 3: Agent & AI */}
        <div className="col-span-12 lg:col-span-6 group relative">
          <Link href="?tab=workforce" className="absolute top-4 right-4 text-xs font-medium text-emerald-400 hover:text-emerald-300 z-10 hidden group-hover:block transition-all">Manage Agents →</Link>
          <AgentPerformanceChart />
        </div>
        <div className="col-span-12 lg:col-span-6 group relative">
          <Link href="?tab=analytics" className="absolute top-4 right-4 text-xs font-medium text-purple-400 hover:text-purple-300 z-10 hidden group-hover:block transition-all">View AI Analytics →</Link>
          <AIAnalytics />
        </div>

        {/* Row 4: Queue, CSAT, SLA */}
        <div className="col-span-12 lg:col-span-4 group relative">
          <QueueStatus />
        </div>
        <div className="col-span-12 lg:col-span-4 group relative">
          <Link href="?tab=analytics" className="absolute top-4 right-4 text-xs font-medium text-yellow-400 hover:text-yellow-300 z-10 hidden group-hover:block transition-all">View CSAT →</Link>
          <CSATTrendChart />
        </div>
        <div className="col-span-12 lg:col-span-4 group relative">
          <SLAPerformanceChart />
        </div>

        {/* Row 5: Priority & Peak Hours */}
        <div className="col-span-12 lg:col-span-6 group relative">
          <TicketPriorityDistribution />
        </div>
        <div className="col-span-12 lg:col-span-6 group relative">
          <PeakHoursHeatmap />
        </div>

      </motion.div>
    </div>
  );
}

function ActivityIcon() {
  return (
    <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function MetricCard({ title, value, subtitle, icon: Icon, color, href }: any) {
  const colorStyles: any = {
    emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    blue: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    purple: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    red: "bg-red-500/10 text-red-500 border-red-500/20",
    amber: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  };

  const Card = (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between h-full hover:bg-zinc-800 transition-colors cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <p className="text-zinc-400 text-sm font-medium">{title}</p>
        <div className={`p-2 rounded-xl border ${colorStyles[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div>
        <h4 className="text-3xl font-bold text-white mb-1">{value}</h4>
        <p className="text-xs text-zinc-500">{subtitle}</p>
      </div>
    </div>
  );

  return href ? <Link href={href} className="block h-full">{Card}</Link> : Card;
}

function AlertItem({ title, time, type }: any) {
  return (
    <div className="p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/50 flex items-start gap-3">
      <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${type === 'critical' ? 'bg-red-500' : type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`} />
      <div>
        <p className="text-sm text-zinc-200">{title}</p>
        <p className="text-xs text-zinc-500 mt-1">{time}</p>
      </div>
    </div>
  );
}
