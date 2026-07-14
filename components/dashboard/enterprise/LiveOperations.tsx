import { motion } from "framer-motion";
import { Activity, Globe, MapPin, Users, Zap, ShieldAlert, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Tickets } from "./Tickets";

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
        <div className="lg:col-span-2 group">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 min-h-[400px] flex flex-col relative overflow-hidden group-hover:border-zinc-700 transition-colors"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-zinc-400" /> Global Traffic Map
              </h3>
            </div>
            
            <div className="flex-1 border border-zinc-800/50 rounded-xl bg-zinc-950/50 flex flex-col relative overflow-hidden h-[400px]">
              {/* World Map Image Background */}
              <div 
                className="absolute inset-0 bg-[url('/worldmap.png')] bg-[length:100%_100%] bg-center bg-no-repeat opacity-40 mix-blend-screen"
                style={{ filter: 'brightness(1.5) contrast(1.2) hue-rotate(200deg)' }}
              ></div>
              
              {/* Map Points with detailed tooltips */}
              {/* Africa */}
              <a href="#top-repeated-tickets" className="absolute top-[65%] left-[52%] group/point z-20 block">
                <span className="relative flex h-3 w-3 hover:scale-125 transition-transform cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                </span>
                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-700"></div>
                  <div className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-900"></div>
                  <p className="text-sm font-semibold text-white mb-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-500" /> Africa (Cape Town)</p>
                  <div className="space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between"><span>Top Issue:</span><span className="text-white font-medium truncate ml-2">App Crash</span></div>
                    <div className="flex justify-between"><span>Repeated Tickets:</span><span className="text-white font-medium">24</span></div>
                    <div className="flex justify-between"><span>Status:</span><span className="text-emerald-400 font-medium">Optimal</span></div>
                  </div>
                </div>
              </a>

              {/* Australia */}
              <a href="#top-repeated-tickets" className="absolute top-[80%] left-[81%] group/point z-20 block">
                <span className="relative flex h-3 w-3 hover:scale-125 transition-transform cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                </span>
                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-700"></div>
                  <div className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-900"></div>
                  <p className="text-sm font-semibold text-white mb-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-500" /> Australia (Sydney)</p>
                  <div className="space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between"><span>Top Issue:</span><span className="text-white font-medium truncate ml-2">SSO Timeout</span></div>
                    <div className="flex justify-between"><span>Repeated Tickets:</span><span className="text-white font-medium">42</span></div>
                    <div className="flex justify-between"><span>Status:</span><span className="text-emerald-400 font-medium">Optimal</span></div>
                  </div>
                </div>
              </a>

              {/* Russia */}
              <a href="#top-repeated-tickets" className="absolute top-[25%] left-[70%] group/point z-20 block">
                <span className="relative flex h-3 w-3 hover:scale-125 transition-transform cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
                </span>
                {/* Tooltip points DOWN to avoid being cut off by the top border */}
                <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-b-zinc-700"></div>
                  <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 border-8 border-transparent border-b-zinc-900"></div>
                  <p className="text-sm font-semibold text-white mb-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-amber-500" /> Russia (Moscow)</p>
                  <div className="space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between"><span>Top Issue:</span><span className="text-white font-medium truncate ml-2">Billing Cycle Error</span></div>
                    <div className="flex justify-between"><span>Repeated Tickets:</span><span className="text-white font-medium">156</span></div>
                    <div className="flex justify-between"><span>Status:</span><span className="text-amber-400 font-medium">Degraded</span></div>
                  </div>
                </div>
              </a>

              {/* New Zealand */}
              <a href="#top-repeated-tickets" className="absolute top-[90%] left-[91%] group/point z-20 block">
                <span className="relative flex h-3 w-3 hover:scale-125 transition-transform cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                </span>
                <div className="absolute bottom-full mb-3 right-0 w-48 bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute -bottom-2 right-1 border-8 border-transparent border-t-zinc-700"></div>
                  <div className="absolute -bottom-[7px] right-1 border-8 border-transparent border-t-zinc-900"></div>
                  <p className="text-sm font-semibold text-white mb-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-500" /> New Zealand (Auckland)</p>
                  <div className="space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between"><span>Top Issue:</span><span className="text-white font-medium truncate ml-2">Mac Client Bug</span></div>
                    <div className="flex justify-between"><span>Repeated Tickets:</span><span className="text-white font-medium">12</span></div>
                    <div className="flex justify-between"><span>Status:</span><span className="text-emerald-400 font-medium">Optimal</span></div>
                  </div>
                </div>
              </a>

              {/* India */}
              <a href="#top-repeated-tickets" className="absolute top-[55%] left-[65%] group/point z-20 block">
                <span className="relative flex h-3 w-3 hover:scale-125 transition-transform cursor-pointer">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
                </span>
                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-2xl opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-700"></div>
                  <div className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-900"></div>
                  <p className="text-sm font-semibold text-white mb-2 flex items-center gap-1"><MapPin className="w-3 h-3 text-blue-500" /> India (Mumbai)</p>
                  <div className="space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between"><span>Top Issue:</span><span className="text-white font-medium truncate ml-2">API Gateway Timeout</span></div>
                    <div className="flex justify-between"><span>Repeated Tickets:</span><span className="text-white font-medium">89</span></div>
                    <div className="flex justify-between"><span>Status:</span><span className="text-blue-400 font-medium">High Load</span></div>
                  </div>
                </div>
              </a>
            </div>

            {/* Additional Global Metrics */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-zinc-950/50 rounded-lg border border-zinc-800/50 p-4">
                <p className="text-xs text-zinc-500 mb-1">Active Sessions</p>
                <p className="text-lg font-bold text-white">42,891</p>
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> +12%</p>
              </div>
              <div className="bg-zinc-950/50 rounded-lg border border-zinc-800/50 p-4">
                <p className="text-xs text-zinc-500 mb-1">Global Latency</p>
                <p className="text-lg font-bold text-white">42ms</p>
                <p className="text-xs text-amber-400 mt-1 flex items-center gap-1">Stable</p>
              </div>
              <div className="bg-zinc-950/50 rounded-lg border border-zinc-800/50 p-4">
                <p className="text-xs text-zinc-500 mb-1">Network Load</p>
                <p className="text-lg font-bold text-white">68%</p>
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">Optimal</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="block group">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-4 group-hover:border-zinc-700 transition-colors h-full flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" /> Active Firefights
                </h3>
              </div>
              <div className="space-y-3 flex-1 overflow-y-auto pr-2">
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Billing Cycle Error</span>
                      <span className="text-[10px] text-zinc-500">2h</span>
                    </div>
                    <p className="text-xs text-zinc-300 mb-2">Russia (Moscow) - Escalated priority. 156 repeated tickets reported.</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-red-400 font-medium">Unassigned</span>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">API Gateway Timeout</span>
                      <span className="text-[10px] text-zinc-500">12m</span>
                    </div>
                    <p className="text-xs text-zinc-300 mb-2">India (Mumbai) - High load causing timeouts. 89 repeated tickets reported.</p>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-amber-900/50 flex items-center justify-center text-[8px] text-amber-400 border border-amber-500/20">S</div>
                      <span className="text-[10px] text-zinc-400">Sarah J. investigating</span>
                    </div>
                  </div>
                </div>
            </motion.div>
          </div>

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
              <Link href="?tab=workforce" className="text-xs text-blue-400 hover:text-blue-300">View All</Link>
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
              <Link href="?tab=workforce" className="w-full flex justify-center items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                Manage Shifts <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tickets Component appended below */}
      <div id="top-repeated-tickets" className="pt-8 border-t border-zinc-800/50 mt-8 scroll-mt-6">
        <Tickets variant="widget" />
      </div>
    </div>
  );
}
