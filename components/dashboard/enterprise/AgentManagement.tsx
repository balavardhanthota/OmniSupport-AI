import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, MoreHorizontal, User, Mail, Phone, Calendar, Clock, Activity, CheckCircle, XCircle } from "lucide-react";
import { MOCK_AGENTS } from "@/lib/data/mock-enterprise";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { SlideOver } from "@/components/ui/SlideOver";
import { Building2 } from "lucide-react";
import { MOCK_TEAMS } from "@/lib/data/mock-enterprise";

export function AgentManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [editingAgentId, setEditingAgentId] = useState<string | null>(null);
  
  // New Agent Form State
  const [newAgent, setNewAgent] = useState({
    email: "",
    name: "",
    company: "Acme Corp",
    password: "",
    role: "AGENT",
    team: "Billing Support",
    permissions: {
      "Dashboard": "read",
      "Live Chats": "read",
      "Live Chat History": "read",
      "AI-Agent History": "read",
      "Tickets": "read",
      "Billing & Payments": "read",
      "Documentations": "read",
      "Workforce": "none"
    } as Record<string, string>
  });

  const handlePermissionChange = (page: string, access: string) => {
    setNewAgent(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [page]: access
      }
    }));
  };

  const handleInvite = () => {
    // Generate a new ID and random mock stats
    const agentToSave = {
      ...newAgent,
      id: `agent-${Date.now()}`,
      joinedDate: new Date().toISOString().split('T')[0],
      totalTicketsToday: 0,
      totalResolved: 0,
      totalChatsToday: 0,
      aiAcceptancePercentage: 100,
      csatScore: 100,
      onlineStatus: "OFFLINE",
      currentStatus: "Offline",
      phone: "+1 (555) 000-0000",
      team: newAgent.team,
    };

    // Save to local storage
    const existing = localStorage.getItem('custom_agents');
    let customAgents = existing ? JSON.parse(existing) : [];
    
    if (editingAgentId) {
      const idx = customAgents.findIndex((a: any) => a.id === editingAgentId);
      if (idx !== -1) {
        // Update existing custom agent
        customAgents[idx] = { ...customAgents[idx], ...newAgent, permissions: newAgent.permissions };
      } else {
        // Overwriting a mock agent, add it to custom
        agentToSave.id = editingAgentId;
        customAgents.push(agentToSave);
      }
    } else {
      customAgents.push(agentToSave);
    }
    
    localStorage.setItem('custom_agents', JSON.stringify(customAgents));

    setIsInviteOpen(false);
    setEditingAgentId(null);
    alert(editingAgentId ? "Agent updated!" : `Agent created! They can now log in using ${newAgent.email} and the password you set.`);
    window.location.reload(); // Refresh to ensure it's picked up
  };

  const filteredAgents = MOCK_AGENTS.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Agent Management</h2>
          <p className="text-zinc-400 mt-1 text-sm">Manage {MOCK_AGENTS.length} total agents across all teams.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search agents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-white transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <button 
            onClick={() => {
              setEditingAgentId(null);
              setNewAgent({
                email: "", name: "", company: "Acme Corp", password: "", role: "AGENT", team: "Billing Support",
                permissions: { "Dashboard": "read", "Live Chats": "read", "Live Chat History": "read", "AI-Agent History": "read", "Tickets": "read", "Billing & Payments": "read", "Documentations": "read", "Workforce": "none" }
              });
              setIsInviteOpen(true);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20"
          >
            + Invite Agent
          </button>
        </div>
      </div>

      <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-950/50 border-b border-zinc-800/80 text-xs uppercase font-semibold text-zinc-500">
              <tr>
                <th className="px-6 py-4">Agent Profile</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Company / Role</th>
                <th className="px-6 py-4">Tickets Today</th>
                <th className="px-6 py-4">AI Acceptance</th>
                <th className="px-6 py-4">CSAT</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {(() => {
                const storedStr = typeof window !== 'undefined' ? localStorage.getItem('custom_agents') : null;
                const storedAgents = storedStr ? JSON.parse(storedStr) : [];
                // Filter out MOCK_AGENTS that have been overridden in custom_agents
                const overriddenIds = new Set(storedAgents.map((a: any) => a.id));
                const filteredMocks = MOCK_AGENTS.filter(a => !overriddenIds.has(a.id));
                const allAgents = [...storedAgents, ...filteredMocks];
                const finalFiltered = allAgents.filter(a => 
                  a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                  a.email.toLowerCase().includes(searchTerm.toLowerCase())
                );
                return finalFiltered.map((agent) => (
                  <tr 
                    key={agent.id} 
                    className="hover:bg-zinc-800/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedAgent(agent)}
                  >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/20 shrink-0">
                        <span className="font-semibold text-blue-400">{agent.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{agent.name}</p>
                        <p className="text-xs">{agent.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className={cn(
                        "inline-flex w-fit items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border",
                        agent.onlineStatus === 'ONLINE' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                        agent.onlineStatus === 'AWAY' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                      )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", 
                          agent.onlineStatus === 'ONLINE' ? 'bg-emerald-400' : 
                          agent.onlineStatus === 'AWAY' ? 'bg-amber-400' : 'bg-zinc-400'
                        )} />
                        {agent.onlineStatus}
                      </span>
                      <span className="text-xs text-zinc-500">{agent.currentStatus}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-zinc-200 font-medium flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-zinc-500"/> {agent.company}</p>
                    <p className="text-xs text-zinc-500 mt-1">{agent.team} • {agent.role}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-zinc-200 font-medium">{agent.totalTicketsToday} Tickets</p>
                    <p className="text-xs text-zinc-500">{agent.totalResolved} Resolved</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${agent.aiAcceptancePercentage}%` }} />
                      </div>
                      <span className="text-xs text-zinc-300">{agent.aiAcceptancePercentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className="text-emerald-400 font-medium">{agent.csatScore}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-zinc-700/50 rounded-lg transition-colors text-zinc-400 hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
                ));
              })()}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        title={editingAgentId ? "Edit Agent Profile" : "Invite New Agent & Assign Permissions"}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Email Address</label>
              <input type="email" value={newAgent.email} onChange={e => setNewAgent(p => ({...p, email: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="agent@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
              <input type="text" value={newAgent.name} onChange={e => setNewAgent(p => ({...p, name: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="John Doe" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Password</label>
              <input type="password" value={newAgent.password} onChange={e => setNewAgent(p => ({...p, password: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="Enter temporary password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Role</label>
              <select value={newAgent.role} onChange={e => setNewAgent(p => ({...p, role: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option value="AGENT">Agent</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Team</label>
              <select value={newAgent.team} onChange={e => setNewAgent(p => ({...p, team: e.target.value}))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                {MOCK_TEAMS.map((team) => (
                  <option key={team.id} value={team.name}>{team.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-3">Page-Wise Access Permissions</label>
            <div className="border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900/50">
              <table className="w-full text-sm text-left text-zinc-300">
                <thead className="text-xs uppercase bg-zinc-950/50 border-b border-zinc-800">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-zinc-500">Page / Module</th>
                    <th className="px-4 py-3 font-semibold text-zinc-500 text-center">No Access</th>
                    <th className="px-4 py-3 font-semibold text-zinc-500 text-center">Read Only</th>
                    <th className="px-4 py-3 font-semibold text-zinc-500 text-center">Read & Write</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {Object.keys(newAgent.permissions).map((page) => (
                    <tr key={page} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="px-4 py-3 font-medium text-white">{page}</td>
                      <td className="px-4 py-3 text-center">
                        <input 
                          type="radio" 
                          name={`perm_${page}`} 
                          checked={newAgent.permissions[page] === 'none'} 
                          onChange={() => handlePermissionChange(page, 'none')}
                          className="accent-red-500 w-4 h-4"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input 
                          type="radio" 
                          name={`perm_${page}`} 
                          checked={newAgent.permissions[page] === 'read'} 
                          onChange={() => handlePermissionChange(page, 'read')}
                          className="accent-blue-500 w-4 h-4"
                        />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <input 
                          type="radio" 
                          name={`perm_${page}`} 
                          checked={newAgent.permissions[page] === 'write'} 
                          onChange={() => handlePermissionChange(page, 'write')}
                          className="accent-emerald-500 w-4 h-4"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800">
            <button onClick={() => setIsInviteOpen(false)} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white">Cancel</button>
            <button onClick={handleInvite} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg">
              {editingAgentId ? "Save Changes" : "Save & Add Agent"}
            </button>
          </div>
        </div>
      </Modal>

      <SlideOver
        isOpen={!!selectedAgent}
        onClose={() => setSelectedAgent(null)}
        title={selectedAgent ? "Agent Profile" : ""}
        width="max-w-md"
      >
        {selectedAgent && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/20">
                <span className="text-2xl font-bold text-blue-400">{selectedAgent.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{selectedAgent.name}</h3>
                <p className="text-sm text-zinc-400">{selectedAgent.role} • {selectedAgent.team}</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Building2 className="w-4 h-4 text-zinc-500" /> Allocated to: <span className="font-medium text-blue-400">{selectedAgent.company}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Mail className="w-4 h-4 text-zinc-500" /> {selectedAgent.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Phone className="w-4 h-4 text-zinc-500" /> {selectedAgent.phone}
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Calendar className="w-4 h-4 text-zinc-500" /> Joined {selectedAgent.joinedDate}
              </div>
            </div>

            {/* Attendance & Activity */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" /> Today's Attendance
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Login Time</p>
                  <p className="text-sm font-medium text-white">{selectedAgent.loginTime || "Not Logged In"}</p>
                </div>
                <div className="p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Hours Worked</p>
                  <p className="text-sm font-medium text-white">{selectedAgent.todayWorkingHours}</p>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500" /> Performance Metrics
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Total Chats Today</span>
                  <span className="font-medium text-white">{selectedAgent.totalChatsToday}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Avg First Response</span>
                  <span className="font-medium text-white">{selectedAgent.avgFirstResponseTime}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Avg Resolution</span>
                  <span className="font-medium text-white">{selectedAgent.avgResolutionTime}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">SLA Compliance</span>
                  <span className="font-medium text-emerald-400">{selectedAgent.slaCompliance}%</span>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-purple-500" /> Permissions
              </h4>
              <div className="flex flex-wrap gap-2">
                {Array.isArray(selectedAgent.permissions) 
                  ? selectedAgent.permissions.map((p: string) => (
                      <span key={p} className="px-2 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded text-xs">
                        {p} (Read/Write)
                      </span>
                    ))
                  : Object.entries(selectedAgent.permissions || {}).map(([page, access]) => {
                      if (access === 'none') return null;
                      return (
                        <span key={page} className="px-2 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded text-xs">
                          {page} ({access === 'write' ? 'Read & Write' : 'Read Only'})
                        </span>
                      );
                    })
                }
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex gap-3">
              <button 
                onClick={() => {
                  setEditingAgentId(selectedAgent.id);
                  setNewAgent({
                    email: selectedAgent.email,
                    name: selectedAgent.name,
                    company: selectedAgent.company,
                    password: selectedAgent.password || "",
                    role: selectedAgent.role,
                    team: selectedAgent.team || "Billing Support",
                    permissions: Array.isArray(selectedAgent.permissions) 
                      ? selectedAgent.permissions.reduce((acc: any, curr: string) => ({...acc, [curr]: 'write'}), {
                          "Dashboard": "none", "Live Chats": "none", "Live Chat History": "none", 
                          "AI-Agent History": "none", "Tickets": "none", "Billing & Payments": "none", "Documentations": "none", "Workforce": "none"
                        })
                      : (selectedAgent.permissions || {
                          "Dashboard": "none", "Live Chats": "none", "Live Chat History": "none", 
                          "AI-Agent History": "none", "Tickets": "none", "Billing & Payments": "none", "Documentations": "none", "Workforce": "none"
                        })
                  });
                  setIsInviteOpen(true);
                  setSelectedAgent(null);
                }}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Edit Profile
              </button>
              <button className="flex-1 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors border border-zinc-700">
                View Reports
              </button>
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
}
