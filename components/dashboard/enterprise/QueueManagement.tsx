import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Clock, AlertTriangle, Layers, Activity, Search, Filter } from "lucide-react";
import { MOCK_QUEUES } from "@/lib/data/mock-enterprise";
import { cn } from "@/lib/utils";
import { SlideOver } from "@/components/ui/SlideOver";

export function QueueManagement() {
  const [selectedQueue, setSelectedQueue] = useState<typeof MOCK_QUEUES[0] | null>(null);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Queue Management</h2>
          <p className="text-zinc-400 mt-1 text-sm">Monitor and manage routing queues across all departments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {MOCK_QUEUES.map((queue, index) => (
          <motion.div
            key={queue.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "bg-zinc-900/80 backdrop-blur-xl border rounded-2xl p-5 relative overflow-hidden cursor-pointer hover:bg-zinc-800/80 transition-colors",
              queue.health === 'Critical' ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]' :
              queue.health === 'Warning' ? 'border-amber-500/50' : 'border-zinc-800/80'
            )}
            onClick={() => setSelectedQueue(queue)}
          >
            {queue.overflow && (
              <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Overflow
              </div>
            )}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg border",
                  queue.health === 'Critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                  queue.health === 'Warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-blue-500/10 text-blue-400 border-blue-500/20'
                )}>
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white">{queue.name}</h3>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-zinc-500 text-xs mb-1">Waiting</p>
                <div className="flex items-end gap-2">
                  <span className={cn(
                    "text-2xl font-bold",
                    queue.waiting > 10 ? 'text-red-400' : 'text-white'
                  )}>{queue.waiting}</span>
                  <span className="text-zinc-500 text-xs mb-1">customers</span>
                </div>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-1">Agents</p>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-zinc-400" />
                  <span className="text-xl font-bold text-white">{queue.assignedAgents}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
              <div className="flex items-center gap-1.5 text-sm">
                <Clock className="w-4 h-4 text-zinc-400" />
                <span className="text-zinc-300">Avg: <span className="font-medium text-white">{queue.avgWait}</span></span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Activity className={cn("w-4 h-4", 
                  queue.health === 'Critical' ? 'text-red-400' :
                  queue.health === 'Warning' ? 'text-amber-400' : 'text-emerald-400'
                )} />
                <span className={cn("font-medium",
                  queue.health === 'Critical' ? 'text-red-400' :
                  queue.health === 'Warning' ? 'text-amber-400' : 'text-emerald-400'
                )}>{queue.health}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <SlideOver 
        isOpen={!!selectedQueue} 
        onClose={() => setSelectedQueue(null)}
        title={selectedQueue ? `${selectedQueue.name} Details` : 'Queue Details'}
      >
        {selectedQueue && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Waiting Customers</p>
                <div className="flex items-end gap-2">
                  <span className={`text-3xl font-bold ${selectedQueue.waiting > 10 ? 'text-red-400' : 'text-white'}`}>{selectedQueue.waiting}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Assigned Agents</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{selectedQueue.assignedAgents}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Average Wait Time</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{selectedQueue.avgWait}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Queue Health</p>
                <div className="flex items-end gap-2">
                  <span className={`text-xl font-bold ${selectedQueue.health === 'Critical' ? 'text-red-400' : selectedQueue.health === 'Warning' ? 'text-amber-400' : 'text-emerald-400'}`}>{selectedQueue.health}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Active Tickets in Queue</h3>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors">
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="p-4 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-xl transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="text-xs font-mono text-zinc-500 mb-1 block">#T-89{i}2</span>
                        <h4 className="text-sm font-medium text-white">Need help with {selectedQueue.name.toLowerCase()}</h4>
                      </div>
                      <span className="px-2 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded text-[10px] uppercase font-bold tracking-wider">
                        {i % 2 === 0 ? 'High' : 'Medium'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span>Waiting: {i * 2 + 3}m</span>
                      <span>Assigning agent...</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
}
