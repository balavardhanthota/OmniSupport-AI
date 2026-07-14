import { useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, TrendingDown, Target, Search, MoreHorizontal, Building2 } from "lucide-react";
import { MOCK_TEAMS, MOCK_COMPANIES } from "@/lib/data/mock-enterprise";
import { Modal } from "@/components/ui/Modal";
import { SlideOver } from "@/components/ui/SlideOver";

export function TeamManagement() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<typeof MOCK_TEAMS[0] | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Team Management</h2>
          <p className="text-zinc-400 mt-1 text-sm">Organize agents and track team-level performance.</p>
        </div>
        <button 
          onClick={() => setIsCreateOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20"
        >
          + Create Team
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_TEAMS.map((team, index) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedTeam(team)}
            className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 flex flex-col cursor-pointer hover:bg-zinc-800/80 transition-colors"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{team.name}</h3>
                <p className="text-sm text-zinc-500 mb-1 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5"/> {team.company}</p>
                <p className="text-xs text-zinc-500">Lead: <span className="text-zinc-300">{team.lead}</span></p>
              </div>
              <div className="flex -space-x-2">
                {[...Array(Math.min(team.agentsCount, 3))].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-blue-900/50 flex items-center justify-center">
                    <Users className="w-3 h-3 text-blue-400" />
                  </div>
                ))}
                {team.agentsCount > 3 && (
                  <div className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center">
                    <span className="text-[10px] font-medium text-zinc-400">+{team.agentsCount - 3}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                <p className="text-xs text-zinc-500 mb-1">Online / Total</p>
                <p className="text-lg font-bold text-white">{team.onlineAgents} <span className="text-sm text-zinc-500 font-normal">/ {team.agentsCount}</span></p>
              </div>
              <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                <p className="text-xs text-zinc-500 mb-1">Queue Size</p>
                <p className="text-lg font-bold text-white">{team.queueSize}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50 mt-auto">
              <div>
                <p className="text-xs text-zinc-500 mb-1">Avg SLA</p>
                <div className="flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-emerald-500" />
                  <span className="font-semibold text-white">{team.avgSLA}%</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-zinc-500 mb-1">Performance</p>
                <div className="flex items-center gap-1.5 justify-end">
                  {team.performance.startsWith('+') ? (
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={team.performance.startsWith('+') ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
                    {team.performance}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create Team Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Team"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Company (Tenant)</label>
            <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
              <option>Acme Corp</option>
              <option>Global Tech</option>
              <option>Nexus Industries</option>
              <option>Stark Solutions</option>
              <option>Wayne Enterprises</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Team Name</label>
              <input type="text" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="e.g. Enterprise Support" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Assign Team Lead</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option>Select a lead...</option>
                <option>Sarah Jenkins</option>
                <option>Michael Chen</option>
                <option>Elena Rodriguez</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Add Agents</label>
            <div className="p-4 border border-zinc-800 border-dashed rounded-lg text-center">
              <p className="text-zinc-500 text-sm mb-2">Search and select agents to add to this team.</p>
              <div className="relative max-w-sm mx-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-white focus:outline-none" placeholder="Search agents..." />
              </div>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800">
            <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white">Cancel</button>
            <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg">Create Team</button>
          </div>
        </div>
      </Modal>

      {/* Team Details SlideOver */}
      <SlideOver
        isOpen={!!selectedTeam}
        onClose={() => setSelectedTeam(null)}
        title={selectedTeam ? `${selectedTeam.name} Overview` : "Team Details"}
      >
        {selectedTeam && (
          <div className="space-y-8">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-blue-500" />
              <span className="text-blue-400 font-medium">{selectedTeam.company}</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Total Members</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{selectedTeam.agentsCount}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Online Now</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-emerald-400">{selectedTeam.onlineAgents}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Avg SLA</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{selectedTeam.avgSLA}%</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Performance</p>
                <div className="flex items-end gap-2">
                  <span className={`text-xl font-bold ${selectedTeam.performance.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>{selectedTeam.performance}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Team Members</h3>
                <button className="text-sm text-blue-400 hover:text-blue-300">+ Add Member</button>
              </div>
              
              <div className="space-y-2">
                {/* Mock Member Row (Lead) */}
                <div className="flex items-center justify-between p-3 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-blue-900/20 border border-blue-500/20 flex items-center justify-center text-blue-400 font-medium">
                        {selectedTeam.lead.charAt(0)}
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-zinc-950 rounded-full"></div>
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{selectedTeam.lead}</p>
                      <p className="text-zinc-500 text-xs">Team Lead</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-white text-sm font-medium">99.8%</p>
                      <p className="text-zinc-500 text-xs">SLA</p>
                    </div>
                    <button className="p-1.5 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-800"><MoreHorizontal className="w-4 h-4"/></button>
                  </div>
                </div>

                {/* Mock Member Rows (Agents) */}
                {[...Array(Math.min(selectedTeam.agentsCount - 1, 5))].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-xl transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 font-medium">
                          A{i + 1}
                        </div>
                        <div className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-zinc-950 rounded-full ${i < selectedTeam.onlineAgents - 1 ? 'bg-emerald-500' : 'bg-zinc-600'}`}></div>
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">Agent {i + 1}</p>
                        <p className="text-zinc-500 text-xs">Support Rep</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-white text-sm font-medium">{95 - i}%</p>
                        <p className="text-zinc-500 text-xs">SLA</p>
                      </div>
                      <button className="p-1.5 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-800"><MoreHorizontal className="w-4 h-4"/></button>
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
