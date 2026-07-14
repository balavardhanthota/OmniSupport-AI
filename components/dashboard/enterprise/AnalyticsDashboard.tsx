import { motion } from "framer-motion";
import { Brain, UserCheck, Edit3, XCircle, BarChart3, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const interactionData = [
  { month: "Jan", aiAccepted: 62, aiEdited: 28, aiRejected: 10 },
  { month: "Feb", aiAccepted: 64, aiEdited: 27, aiRejected: 9 },
  { month: "Mar", aiAccepted: 65, aiEdited: 26, aiRejected: 9 },
  { month: "Apr", aiAccepted: 66, aiEdited: 26, aiRejected: 8 },
  { month: "May", aiAccepted: 67, aiEdited: 25, aiRejected: 8 },
  { month: "Jun", aiAccepted: 68.2, aiEdited: 24.5, aiRejected: 7.3 },
];

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">AI & Human Analytics</h2>
          <p className="text-zinc-400 mt-1 text-sm">Monitor Human-in-the-Loop performance and AI effectiveness.</p>
        </div>
      </div>

      {/* Human-in-the-Loop Analytics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-blue-500" /> Human Review Rate
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <AnalyticsCard title="AI Accepted As-Is" value="68.2%" subtitle="↑ 2.4% vs last week" color="emerald" icon={CheckCircleIcon} />
          <AnalyticsCard title="AI Edited by Human" value="24.5%" subtitle="↓ 1.1% vs last week" color="amber" icon={Edit3} />
          <AnalyticsCard title="AI Rejected" value="7.3%" subtitle="↓ 0.5% vs last week" color="red" icon={XCircle} />
          <AnalyticsCard title="Agent Override %" value="12.4%" subtitle="Total manual takeovers" color="blue" icon={UserCheck} />
        </div>
        
        <div className="h-72 bg-zinc-950/50 rounded-xl border border-zinc-800/50 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={interactionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAccepted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorEdited" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRejected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '0.5rem', color: '#fff' }}
                itemStyle={{ color: '#e4e4e7' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Area type="monotone" dataKey="aiAccepted" name="Accepted As-Is" stroke="#10b981" fillOpacity={1} fill="url(#colorAccepted)" />
              <Area type="monotone" dataKey="aiEdited" name="Edited" stroke="#f59e0b" fillOpacity={1} fill="url(#colorEdited)" />
              <Area type="monotone" dataKey="aiRejected" name="Rejected" stroke="#ef4444" fillOpacity={1} fill="url(#colorRejected)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* AI Performance Analytics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-500" /> AI Engine Insights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-zinc-950/50 p-5 rounded-xl border border-zinc-800/50">
            <p className="text-sm text-zinc-400 mb-2">Average Confidence Score</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-white">92.4%</span>
              <span className="text-sm text-emerald-400 flex items-center"><TrendingUp className="w-3 h-3 mr-1"/> High</span>
            </div>
          </div>
          <div className="bg-zinc-950/50 p-5 rounded-xl border border-zinc-800/50">
            <p className="text-sm text-zinc-400 mb-2">Average Tokens / Chat</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-white">450</span>
              <span className="text-sm text-zinc-500 flex items-center">~120 words</span>
            </div>
          </div>
          <div className="bg-zinc-950/50 p-5 rounded-xl border border-zinc-800/50">
            <p className="text-sm text-zinc-400 mb-2">Knowledge Growth</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-white">+142</span>
              <span className="text-sm text-emerald-400 flex items-center">New topics learned this week</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AnalyticsCard({ title, value, subtitle, color, icon: Icon }: any) {
  const colors: any = {
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    red: "text-red-400",
    blue: "text-blue-400",
    purple: "text-purple-400"
  };

  const bgColors: any = {
    emerald: "bg-emerald-500/10 border-emerald-500/20",
    amber: "bg-amber-500/10 border-amber-500/20",
    red: "bg-red-500/10 border-red-500/20",
    blue: "bg-blue-500/10 border-blue-500/20",
    purple: "bg-purple-500/10 border-purple-500/20"
  };

  return (
    <div className="p-5 bg-zinc-950/50 rounded-xl border border-zinc-800/50 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <p className="text-sm text-zinc-400">{title}</p>
        <div className={`p-1.5 rounded-lg border ${bgColors[color]}`}>
          <Icon className={`w-4 h-4 ${colors[color]}`} />
        </div>
      </div>
      <div>
        <h4 className="text-2xl font-bold text-white mb-1">{value}</h4>
        <p className="text-xs text-zinc-500">{subtitle}</p>
      </div>
    </div>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
