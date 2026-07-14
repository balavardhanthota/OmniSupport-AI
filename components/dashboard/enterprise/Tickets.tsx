import { useState } from "react";
import { Ticket, Search, Filter, AlertCircle, CheckCircle, Clock, User, Building, MessageSquare, Paperclip, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { SlideOver } from "@/components/ui/SlideOver";

const MOCK_TICKETS = [
  { id: "#T-5092", title: "Billing Cycle Error", region: "Russia (Moscow)", customer: "Acme Corp", priority: "Critical", status: "Escalated", assignee: "Unassigned", time: "2h ago" },
  { id: "#T-5091", title: "API Gateway Timeout", region: "India (Mumbai)", customer: "Global Tech", priority: "High", status: "Open", assignee: "Sarah Jenkins", time: "12m ago" },
  { id: "#T-5090", title: "SSO Timeout", region: "Australia (Sydney)", customer: "Nexus Ind.", priority: "Medium", status: "In Progress", assignee: "Alex Johnson", time: "1h ago" },
  { id: "#T-5089", title: "App Crash", region: "Africa (Cape Town)", customer: "Wayne Ent.", priority: "Low", status: "Open", assignee: "Mike Chen", time: "5m ago" },
  { id: "#T-5088", title: "Mac Client Bug", region: "New Zealand (Auckland)", customer: "Stark Solutions", priority: "Medium", status: "Resolved", assignee: "Unassigned", time: "1d ago" },
];

export function Tickets({ variant = 'full' }: { variant?: 'full' | 'widget' }) {
  const isWidget = variant === 'widget';
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<typeof MOCK_TICKETS[0] | null>(null);

  const filtered = MOCK_TICKETS.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 id={isWidget ? "top-repeated-tickets" : undefined} className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Ticket className="w-6 h-6 text-blue-500" /> {isWidget ? "Top Repeated Tickets" : "Ticket Management"}
          </h2>
          <p className="text-zinc-400 mt-1 text-sm">
            {isWidget ? "Most frequent regional issues and escalation tracking." : "View, assign, and manage customer support tickets."}
          </p>
        </div>
        {!isWidget && (
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search tickets..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-white transition-colors">
              <Filter className="w-4 h-4" /> Filters
            </button>
            <button 
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Create Ticket
            </button>
          </div>
        )}
      </div>

      {!isWidget && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 border-t-2 border-t-red-500">
            <p className="text-sm text-zinc-400 mb-1">Escalated</p>
            <h4 className="text-3xl font-bold text-white">12</h4>
          </div>
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 border-t-2 border-t-blue-500">
            <p className="text-sm text-zinc-400 mb-1">Open</p>
            <h4 className="text-3xl font-bold text-white">84</h4>
          </div>
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 border-t-2 border-t-amber-500">
            <p className="text-sm text-zinc-400 mb-1">In Progress</p>
            <h4 className="text-3xl font-bold text-white">45</h4>
          </div>
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-5 border-t-2 border-t-emerald-500">
            <p className="text-sm text-zinc-400 mb-1">Resolved (Today)</p>
            <h4 className="text-3xl font-bold text-white">312</h4>
          </div>
        </div>
      )}      <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-950/50 border-b border-zinc-800/80 text-xs uppercase font-semibold text-zinc-500">
              <tr>
                <th className="px-6 py-4">Ticket</th>
                <th className="px-6 py-4">Region / Company</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Assignee</th>
                <th className="px-6 py-4">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filtered.map((ticket) => (
                <tr 
                  key={ticket.id} 
                  className="hover:bg-zinc-800/30 transition-colors cursor-pointer"
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <td className="px-6 py-4">
                    <p className="text-white font-medium mb-1">{ticket.title}</p>
                    <span className="text-xs font-mono text-zinc-500">{ticket.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-zinc-300 font-medium mb-1">{ticket.region}</p>
                    <span className="text-xs text-zinc-500">{ticket.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider border", 
                      ticket.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                      ticket.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                      ticket.priority === 'Medium' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                    )}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-zinc-300">
                      {ticket.status === 'Open' ? <AlertCircle className="w-4 h-4 text-blue-500" /> :
                       ticket.status === 'Resolved' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> :
                       ticket.status === 'Escalated' ? <AlertCircle className="w-4 h-4 text-red-500" /> :
                       <Clock className="w-4 h-4 text-amber-500" />}
                      {ticket.status}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {ticket.assignee === 'Unassigned' ? (
                      <div onClick={(e) => e.stopPropagation()}>
                        <select className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-300 focus:outline-none focus:border-blue-500 cursor-pointer">
                          <option value="">Assign Agent...</option>
                          <option value="Sarah Jenkins">Sarah Jenkins</option>
                          <option value="Alex Johnson">Alex Johnson</option>
                          <option value="Mike Chen">Mike Chen</option>
                          <option value="David Kim">David Kim</option>
                        </select>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/20 text-[10px] text-blue-400">
                          {ticket.assignee.charAt(0)}
                        </div>
                        <span className="text-zinc-300 text-sm">{ticket.assignee}</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {ticket.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Ticket"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Company (Tenant)</label>
            <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
              <option>Select a customer...</option>
              <option>Acme Corp</option>
              <option>Global Tech</option>
              <option>Wayne Enterprises</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Subject</label>
            <input type="text" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="Brief description of the issue" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Priority</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Assign To</label>
              <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 appearance-none">
                <option>Unassigned</option>
                <option>Sarah Jenkins</option>
                <option>Alex Johnson</option>
                <option>Mike Chen</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Description</label>
            <textarea className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 min-h-[100px]" placeholder="Provide detailed information about the issue..."></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800">
            <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white">Cancel</button>
            <button onClick={() => setIsCreateOpen(false)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg">Create Ticket</button>
          </div>
        </div>
      </Modal>

      <SlideOver
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        title={selectedTicket ? selectedTicket.id : ""}
        width="max-w-2xl"
      >
        {selectedTicket && (
          <div className="flex flex-col h-full">
            <div className="space-y-6 flex-1">
              {/* Header Info */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{selectedTicket.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className={cn("px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider border", 
                    selectedTicket.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                    selectedTicket.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                    selectedTicket.priority === 'Medium' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                    'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                  )}>
                    {selectedTicket.priority} Priority
                  </span>
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Building className="w-4 h-4" /> {selectedTicket.region} - {selectedTicket.customer}
                  </span>
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Clock className="w-4 h-4" /> Opened {selectedTicket.time}
                  </span>
                </div>
              </div>

              {/* Status and Assignment */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <p className="text-xs text-zinc-500 mb-2">Current Status</p>
                  <div className="flex items-center gap-2">
                    {selectedTicket.status === 'Open' ? <AlertCircle className="w-5 h-5 text-blue-500" /> :
                     selectedTicket.status === 'Resolved' ? <CheckCircle className="w-5 h-5 text-emerald-500" /> :
                     selectedTicket.status === 'Escalated' ? <AlertCircle className="w-5 h-5 text-red-500" /> :
                     <Clock className="w-5 h-5 text-amber-500" />}
                    <span className="text-lg font-medium text-white">{selectedTicket.status}</span>
                  </div>
                </div>
                <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <p className="text-xs text-zinc-500 mb-2">Assignee</p>
                  {selectedTicket.assignee === 'Unassigned' ? (
                    <select className="bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:border-blue-500 w-full cursor-pointer">
                      <option value="">Assign Agent...</option>
                      <option value="Sarah Jenkins">Sarah Jenkins</option>
                      <option value="Alex Johnson">Alex Johnson</option>
                      <option value="Mike Chen">Mike Chen</option>
                      <option value="David Kim">David Kim</option>
                    </select>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/20 text-sm font-medium text-blue-400">
                        {selectedTicket.assignee.charAt(0)}
                      </div>
                      <span className="text-white font-medium">{selectedTicket.assignee}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Activity Timeline / Conversation */}
              <div>
                <h4 className="text-sm font-semibold text-white mb-4">Conversation History</h4>
                <div className="space-y-4">
                  
                  {/* Customer Message */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-medium text-zinc-400 shrink-0 mt-1">C</div>
                    <div className="flex-1">
                      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl rounded-tl-none">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-white text-sm">Company Contact</span>
                          <span className="text-xs text-zinc-500">{selectedTicket.time}</span>
                        </div>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          Hi team, we are currently experiencing an issue where {selectedTicket.title.toLowerCase()}. It's affecting our production environment. Can you look into this ASAP?
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* System Message */}
                  <div className="flex gap-4 pl-12">
                    <div className="flex-1 text-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-500">
                        <User className="w-3.5 h-3.5" /> Ticket assigned to {selectedTicket.assignee}
                      </span>
                    </div>
                  </div>
                  
                  {/* Agent Reply (if assigned) */}
                  {selectedTicket.assignee !== 'Unassigned' && (
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-900/50 border border-blue-500/20 flex items-center justify-center text-xs font-medium text-blue-400 shrink-0 mt-1">{selectedTicket.assignee.charAt(0)}</div>
                      <div className="flex-1">
                        <div className="bg-blue-950/20 border border-blue-900/30 p-4 rounded-xl rounded-tl-none">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-blue-400 text-sm">{selectedTicket.assignee} <span className="text-zinc-500 font-normal ml-1">(Support)</span></span>
                            <span className="text-xs text-zinc-500">Just now</span>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            Hello! I am looking into this right now. I will update you as soon as I have more information.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                </div>
              </div>
            </div>

            {/* Reply Box */}
            <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden focus-within:border-zinc-700 focus-within:ring-1 focus-within:ring-zinc-700 transition-all">
              <textarea 
                className="w-full bg-transparent p-4 text-sm text-white focus:outline-none min-h-[120px] resize-none"
                placeholder="Type your reply here..."
              ></textarea>
              <div className="bg-zinc-950/50 p-3 flex justify-between items-center border-t border-zinc-800">
                <div className="flex gap-2">
                  <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"><Paperclip className="w-4 h-4" /></button>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors">Internal Note</button>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                    <Send className="w-4 h-4" /> Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
}
