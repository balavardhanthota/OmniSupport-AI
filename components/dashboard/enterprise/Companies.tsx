import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Search, Filter, MoreHorizontal, Building, ArrowUpRight, TrendingUp, Mail, Phone, Globe, MessageSquare, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SlideOver } from "@/components/ui/SlideOver";
import { Modal } from "@/components/ui/Modal";

import { MOCK_COMPANIES } from "@/lib/data/mock-enterprise";

export function Companies() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState<typeof MOCK_COMPANIES[0] | null>(null);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const filtered = MOCK_COMPANIES.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const atRiskCount = MOCK_COMPANIES.filter(c => c.health === 'At Risk' || c.health === 'Warning').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Star className="w-6 h-6 text-blue-500" /> Companies (Tenants)
          </h2>
          <p className="text-zinc-400 mt-1 text-sm">Monitor enterprise client health, MRR, and global ticket allocations.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search companies..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-white transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5">
          <p className="text-sm text-zinc-400 mb-1">Total Active Enterprises</p>
          <div className="flex items-end gap-3">
            <h4 className="text-3xl font-bold text-white">{MOCK_COMPANIES.length}</h4>
            <span className="text-sm text-emerald-400 flex items-center mb-1"><TrendingUp className="w-4 h-4 mr-1"/> Stable</span>
          </div>
        </div>
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5">
          <p className="text-sm text-zinc-400 mb-1">Accounts At Risk</p>
          <div className="flex items-end gap-3">
            <h4 className="text-3xl font-bold text-red-400">{atRiskCount}</h4>
            <span className="text-sm text-zinc-500 mb-1">Requires attention</span>
          </div>
        </div>
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5">
          <p className="text-sm text-zinc-400 mb-1">Avg Resolution Time (VIPs)</p>
          <div className="flex items-end gap-3">
            <h4 className="text-3xl font-bold text-emerald-400">14m</h4>
            <span className="text-sm text-zinc-500 mb-1">Target: &lt;15m</span>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-950/50 border-b border-zinc-800/80 text-xs uppercase font-semibold text-zinc-500">
              <tr>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Plan / MRR</th>
                <th className="px-6 py-4">Health</th>
                <th className="px-6 py-4">Active / Closed Tickets</th>
                <th className="px-6 py-4">CSAT (Agent/Bot)</th>
                <th className="px-6 py-4">Last Contact</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filtered.map((company) => (
                <tr 
                  key={company.id} 
                  className="hover:bg-zinc-800/30 transition-colors cursor-pointer"
                  onClick={() => setSelectedCompany(company)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-900/20 flex items-center justify-center border border-blue-500/20 shrink-0 text-blue-400">
                        <Building className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{company.name}</p>
                        <p className="text-xs text-zinc-500">{company.activeUsers} Users</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-1 rounded text-xs font-medium border", 
                      company.plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                      company.plan === 'Premium' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                      'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                    )}>
                      {company.plan}
                    </span>
                    <p className="text-zinc-300 mt-1.5">{company.mrr}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", 
                        company.health === 'Excellent' || company.health === 'Good' ? 'bg-emerald-500' :
                        company.health === 'Warning' ? 'bg-amber-500' : 'bg-red-500'
                      )} />
                      <span className="text-zinc-300">{company.health}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("font-medium", company.ticketsOpen > 5 ? "text-red-400" : "text-zinc-300")}>
                      {company.ticketsOpen} Active
                    </span>
                    <p className="text-xs text-zinc-500 mt-1">{company.ticketsClosed} Closed</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-emerald-400">
                      {company.agentCsat} <span className="text-zinc-500 text-xs">/ {company.botCsat}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-300">
                    {company.lastContact}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-zinc-700/50 rounded-lg transition-colors text-zinc-400 hover:text-white">
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SlideOver
        isOpen={!!selectedCompany}
        onClose={() => setSelectedCompany(null)}
        title={selectedCompany ? "Company Details" : ""}
      >
        {selectedCompany && (
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-blue-900/20 flex items-center justify-center border border-blue-500/20 shrink-0 text-blue-400">
                <Building className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{selectedCompany.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn("px-2 py-0.5 rounded text-xs font-medium border", 
                    selectedCompany.plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                    selectedCompany.plan === 'Premium' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                    'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                  )}>
                    {selectedCompany.plan}
                  </span>
                  <span className="text-zinc-500 text-sm"> • {selectedCompany.mrr} MRR</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Account Health</p>
                <div className="flex items-center gap-2">
                  <div className={cn("w-3 h-3 rounded-full", 
                    selectedCompany.health === 'Excellent' || selectedCompany.health === 'Good' ? 'bg-emerald-500' :
                    selectedCompany.health === 'Warning' ? 'bg-amber-500' : 'bg-red-500'
                  )} />
                  <span className="text-xl font-bold text-white">{selectedCompany.health}</span>
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">Allocated Agents</p>
                <div className="flex items-end gap-2">
                  <span className="text-xl font-bold text-white">{selectedCompany.agentsAllocated}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Key Contacts</h4>
              <div className="space-y-3 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3 text-zinc-300">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-medium">JD</div>
                    <div>
                      <p className="text-white font-medium">Jane Doe</p>
                      <p className="text-xs text-zinc-500">VP of Engineering</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-1.5 text-zinc-400 hover:text-white rounded bg-zinc-800"><Mail className="w-4 h-4"/></button>
                    <button className="p-1.5 text-zinc-400 hover:text-white rounded bg-zinc-800"><Phone className="w-4 h-4"/></button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-white">Active Tickets ({selectedCompany.ticketsOpen})</h4>
                <button className="text-xs text-blue-400 hover:text-blue-300">View All History</button>
              </div>
              
              {selectedCompany.ticketsOpen > 0 ? (
                <div className="space-y-3">
                  {[...Array(selectedCompany.ticketsOpen)].map((_, i) => (
                    <div key={i} className="p-4 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 rounded-xl transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="text-xs font-mono text-zinc-500 mb-1 block">#T-98{i}4</span>
                          <h4 className="text-sm font-medium text-white">Integration issue with {selectedCompany.name} API</h4>
                        </div>
                        <span className="px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-[10px] uppercase font-bold tracking-wider">
                          High
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-zinc-400 mt-3">
                        <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5"/> 4 updates</span>
                        <span className="flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5"/> Escalated</span>
                        <span>Assignee: Sarah Jenkins</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 border border-zinc-800 border-dashed rounded-xl text-center text-zinc-500">
                  <Check className="w-8 h-8 mx-auto mb-2 text-zinc-600" />
                  No active tickets. Account is healthy.
                </div>
              )}
            </div>
            
            <div className="pt-4 flex gap-3 border-t border-zinc-800">
              <button 
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
                onClick={() => setIsInviteOpen(true)}
              >
                Create Agent Login
              </button>
              <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors border border-zinc-700">
                Account Settings
              </button>
            </div>
          </div>
        )}
      </SlideOver>

      <Modal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        title="Invite New Agent for Tenant"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Email Address</label>
            <input type="email" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="agent@company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Full Name</label>
            <input type="text" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Company (Tenant)</label>
            <input type="text" disabled value={selectedCompany?.name || ''} className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-500 cursor-not-allowed" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Initial Team</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option>Billing Support</option>
                <option>L2 Support</option>
                <option>VIP Support</option>
                <option>Inbound Sales</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Initial Role</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option>Support Agent</option>
                <option>Senior Agent</option>
                <option>Team Lead</option>
              </select>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800">
            <button onClick={() => setIsInviteOpen(false)} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white">Cancel</button>
            <button onClick={() => setIsInviteOpen(false)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg">Send Invite</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
