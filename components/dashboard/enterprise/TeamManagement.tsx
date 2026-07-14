import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, TrendingUp, TrendingDown, Target, Search, MoreHorizontal, Building2, UserPlus, UserMinus } from "lucide-react";
import { MOCK_TEAMS, MOCK_AGENTS } from "@/lib/data/mock-enterprise";
import { Modal } from "@/components/ui/Modal";
import { SlideOver } from "@/components/ui/SlideOver";
import { cn } from "@/lib/utils";

export function TeamManagement() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<typeof MOCK_TEAMS[0] | null>(null);
  const [allAgents, setAllAgents] = useState<any[]>(MOCK_AGENTS);
  const [showAddMember, setShowAddMember] = useState(false);
  const [activeMemberMenu, setActiveMemberMenu] = useState<string | null>(null);

  useEffect(() => {
    // Load custom agents from localStorage
    const savedAgents = localStorage.getItem("custom_agents");
    if (savedAgents) {
      try {
        const parsed = JSON.parse(savedAgents);
        setAllAgents([...parsed, ...MOCK_AGENTS]);
      } catch (e) {
        setAllAgents(MOCK_AGENTS);
      }
    }
  }, []);

  // Update team assignment
  const handleUpdateAgentTeam = (agentId: string, newTeam: string | null) => {
    const savedAgents = localStorage.getItem("custom_agents");
    if (savedAgents) {
      try {
        const parsed = JSON.parse(savedAgents);
        const updated = parsed.map((a: any) => a.id === agentId ? { ...a, team: newTeam } : a);
        localStorage.setItem("custom_agents", JSON.stringify(updated));
        
        // Update local state
        setAllAgents(allAgents.map(a => a.id === agentId ? { ...a, team: newTeam } : a));
      } catch (e) {
        console.error("Error updating agent team", e);
      }
    }
    setActiveMemberMenu(null);
    setShowAddMember(false);
  };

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
        {MOCK_TEAMS.map((team, index) => {
          const teamAgents = allAgents.filter(a => a.team === team.name);
          const agentsCount = teamAgents.length;
          const onlineCount = teamAgents.filter(a => a.onlineStatus === 'ONLINE').length;
          
          return (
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
                {teamAgents.slice(0, 3).map((agent, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-blue-900/50 flex items-center justify-center text-xs text-blue-400 font-medium overflow-hidden">
                    {agent.name?.charAt(0) || agent.email?.charAt(0) || 'A'}
                  </div>
                ))}
                {agentsCount > 3 && (
                  <div className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center">
                    <span className="text-[10px] font-medium text-zinc-400">+{agentsCount - 3}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                <p className="text-xs text-zinc-500 mb-1">Online / Total</p>
                <p className="text-lg font-bold text-white">{onlineCount} <span className="text-sm text-zinc-500 font-normal">/ {agentsCount}</span></p>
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
          );
        })}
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
        onClose={() => { setSelectedTeam(null); setShowAddMember(false); setActiveMemberMenu(null); }}
        title={selectedTeam ? `${selectedTeam.name} Overview` : "Team Details"}
      >
        {selectedTeam && (
          <div className="space-y-8">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-blue-500" />
              <span className="text-blue-400 font-medium">{selectedTeam.company}</span>
            </div>
            
            {(() => {
              const teamAgents = allAgents.filter(a => a.team === selectedTeam.name);
              const unassignedAgents = allAgents.filter(a => a.team !== selectedTeam.name);
              return (
              <>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Total Members</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{teamAgents.length}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Online Now</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-emerald-400">{teamAgents.filter(a => a.onlineStatus === 'ONLINE').length}</span>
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
                <div className="relative">
                  <button onClick={() => setShowAddMember(!showAddMember)} className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
                    <UserPlus className="w-4 h-4" /> Add Member
                  </button>
                  
                  <AnimatePresence>
                    {showAddMember && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-64 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl z-20 overflow-hidden"
                      >
                        <div className="p-2 border-b border-zinc-800">
                          <input type="text" placeholder="Search agents..." className="w-full bg-zinc-950 border border-zinc-800 rounded md px-3 py-1.5 text-xs text-white" />
                        </div>
                        <div className="max-h-60 overflow-y-auto p-1">
                          {unassignedAgents.length === 0 ? (
                            <p className="text-xs text-zinc-500 text-center py-4">No unassigned agents found.</p>
                          ) : (
                            unassignedAgents.map(agent => (
                              <button key={agent.id} onClick={() => handleUpdateAgentTeam(agent.id, selectedTeam.name)} className="w-full text-left px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded transition-colors flex items-center justify-between">
                                <span className="truncate pr-2">{agent.name || agent.email}</span>
                                <span className="text-[10px] text-zinc-500 shrink-0">{agent.team || 'None'}</span>
                              </button>
                            ))
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <div className="space-y-2">
                {teamAgents.length === 0 ? (
                  <p className="text-center text-sm text-zinc-500 py-8">No members in this team.</p>
                ) : (
                  teamAgents.map((agent) => (
                    <div key={agent.id} className="flex items-center justify-between p-3 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-xl transition-colors relative">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-medium", agent.role?.toLowerCase().includes('lead') ? "bg-blue-900/20 border border-blue-500/20 text-blue-400" : "bg-zinc-800 text-zinc-400")}>
                            {agent.name?.charAt(0) || agent.email?.charAt(0) || 'A'}
                          </div>
                          <div className={cn("absolute bottom-0 right-0 w-3 h-3 border-2 border-zinc-950 rounded-full", agent.onlineStatus === 'ONLINE' ? 'bg-emerald-500' : 'bg-zinc-600')}></div>
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm">{agent.name || agent.email}</p>
                          <p className="text-zinc-500 text-xs">{agent.role || 'Agent'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-white text-sm font-medium">{agent.slaCompliance || 95}%</p>
                          <p className="text-zinc-500 text-xs">SLA</p>
                        </div>
                        <div className="relative">
                          <button onClick={() => setActiveMemberMenu(activeMemberMenu === agent.id ? null : agent.id)} className="p-1.5 text-zinc-500 hover:text-white rounded-lg hover:bg-zinc-800"><MoreHorizontal className="w-4 h-4"/></button>
                          
                          <AnimatePresence>
                            {activeMemberMenu === agent.id && (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                                className="absolute right-0 top-full mt-1 w-48 bg-zinc-800 border border-zinc-700 rounded-lg shadow-xl z-20 py-1"
                              >
                                <div className="px-3 py-1.5 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Move to Team</div>
                                {MOCK_TEAMS.filter(t => t.name !== selectedTeam.name).map(t => (
                                  <button key={t.id} onClick={() => handleUpdateAgentTeam(agent.id, t.name)} className="w-full text-left px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-700 transition-colors truncate">
                                    {t.name}
                                  </button>
                                ))}
                                <div className="h-px bg-zinc-700 my-1"></div>
                                <button onClick={() => handleUpdateAgentTeam(agent.id, null)} className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-zinc-700 transition-colors flex items-center gap-2">
                                  <UserMinus className="w-3.5 h-3.5" /> Remove
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            </>
            );
            })()}
          </div>
        )}
      </SlideOver>
    </div>
  );
}
