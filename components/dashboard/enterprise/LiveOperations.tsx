import { motion } from "framer-motion";
import { Activity, Globe, MapPin, Users, Zap, ShieldAlert, ArrowUpRight } from "lucide-react";

export function LiveOperations() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-500" /> Live Operations
          </h2>
          <p className="text-zinc-400 mt-1 text-sm">Real-time command center for active sessions and global workforce.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          3 Escalations
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 min-h-[400px] flex flex-col relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
          
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-zinc-400" /> Global Traffic Map
          </h3>
          
          <div className="flex-1 border border-zinc-800/50 rounded-xl bg-zinc-950/50 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-zinc-900 to-zinc-950"></div>
            
            {/* Mock Map Points */}
            <div className="absolute top-1/4 left-1/4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <div className="absolute top-1/2 right-1/3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
            </div>
            <div className="absolute bottom-1/3 left-1/2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
            </div>

            <MapPin className="w-12 h-12 text-zinc-600 mb-4" />
            <p className="text-zinc-400">Interactive Map Component Loading...</p>
            <p className="text-xs text-zinc-500 mt-2">Showing 42 active regional clusters</p>
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" /> Active Firefights
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-semibold text-red-400 uppercase">Billing API Outage</span>
                  <span className="text-xs text-zinc-500">12m</span>
                </div>
                <p className="text-sm text-zinc-300 mb-2">Payment gateway failing for EU region. 45 tickets queued.</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-xs text-blue-400">AJ</div>
                  <span className="text-xs text-zinc-500">Alex J. investigating</span>
                </div>
              </div>
              
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-semibold text-amber-400 uppercase">High Latency</span>
                  <span className="text-xs text-zinc-500">4m</span>
                </div>
                <p className="text-sm text-zinc-300">Singapore node showing 400ms+ response times.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-500" /> Agent Shift Status
              </h3>
              <button className="text-xs text-blue-400 hover:text-blue-300">View All</button>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-sm text-zinc-300">Online</span>
                </div>
                <span className="font-mono text-white">124</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-sm text-zinc-300">On Break</span>
                </div>
                <span className="font-mono text-white">18</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-sm text-zinc-300">Offline / MIA</span>
                </div>
                <span className="font-mono text-white">3</span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-zinc-800/50">
              <button className="w-full flex justify-center items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                Manage Shifts <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
