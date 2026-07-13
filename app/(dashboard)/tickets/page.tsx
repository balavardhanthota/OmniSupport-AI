"use client";

import { useEffect, useState } from "react";
import { Ticket, Search, Filter, Clock, CheckCircle2, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type TicketType = {
  id: string;
  title: string;
  description: string;
  team: string;
  user: string;
  email: string;
  status: string;
  date: string;
  priority?: string;
};

type Comment = {
  id: string;
  author: string;
  role: string;
  content: string;
  timestamp: string;
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<TicketType[]>([]);
  
  // Filters and Search
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Modals
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [ticketForm, setTicketForm] = useState({ title: "", description: "", team: "", priority: "" });

  // Comments
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (selectedTicket) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setComments([
        {
          id: "1",
          author: "Praveen",
          role: "Technical Team",
          content: "I checked the server logs, the user's connection dropped due to a packet timeout on the East Coast relay.",
          timestamp: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
        },
        {
          id: "2",
          author: "Agent Smith",
          role: "Support Agent",
          content: "Thanks Praveen. Should I advise them to switch to the Central relay for now?",
          timestamp: new Date(Date.now() - 1800000).toISOString() // 30 mins ago
        },
        {
          id: "3",
          author: "Praveen",
          role: "Technical Team",
          content: "Yes, that would be a good temporary fix until the ISP resolves the routing issue.",
          timestamp: new Date(Date.now() - 900000).toISOString() // 15 mins ago
        }
      ]);
    } else {
      setComments([]);
      setNewComment("");
    }
  }, [selectedTicket]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: Date.now().toString(),
      author: "Agent Smith",
      role: "Support Agent",
      content: newComment,
      timestamp: new Date().toISOString()
    };
    setComments([...comments, comment]);
    setNewComment("");
  };

  useEffect(() => {
    loadTickets();
  }, []);

  function loadTickets() {
    try {
      const stored = localStorage.getItem("vpn_tickets");
      if (stored) {
        setTickets(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateTicket = () => {
    const newTicket: TicketType = {
      id: "TKT-" + Math.floor(Math.random() * 10000),
      title: ticketForm.title,
      description: ticketForm.description,
      team: ticketForm.team,
      priority: ticketForm.priority || "Medium",
      user: "Admin Created",
      email: "admin@system.local",
      status: "Open",
      date: new Date().toISOString()
    };
    
    try {
      const existingStr = localStorage.getItem("vpn_tickets");
      const existing = existingStr ? JSON.parse(existingStr) : [];
      localStorage.setItem("vpn_tickets", JSON.stringify([newTicket, ...existing]));
      loadTickets();
    } catch (e) {
      console.error("Failed to save ticket", e);
    }

    setShowCreateModal(false);
    setTicketForm({ title: "", description: "", team: "", priority: "" });
  };

  const handleResolveTicket = (id: string) => {
    const updated = tickets.map(t => t.id === id ? { ...t, status: "Resolved" } : t);
    setTickets(updated);
    localStorage.setItem("vpn_tickets", JSON.stringify(updated));
    if (selectedTicket?.id === id) {
      setSelectedTicket({ ...selectedTicket, status: "Resolved" });
    }
  };

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    const matchesPriority = priorityFilter === "All" || t.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="flex-1 h-full overflow-y-auto bg-white dark:bg-zinc-950 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-zinc-950 dark:text-white tracking-tight mb-2 flex items-center gap-3">
              <Ticket className="w-8 h-8 text-blue-500" />
              Support Tickets
            </h1>
            <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">Manage and resolve customer issues.</p>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-zinc-950 dark:text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Create Ticket
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search tickets..." 
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                showFilters || statusFilter !== "All" || priorityFilter !== "All" 
                  ? "bg-blue-500/10 border-blue-500/30 text-blue-400" 
                  : "bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
              )}
            >
              <Filter className="w-4 h-4" /> Filter
            </button>

            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-64 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg dark:shadow-2xl z-20 p-4"
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 uppercase mb-2">Status</label>
                      <div className="flex gap-2">
                        {['All', 'Open', 'Resolved'].map(s => (
                          <button 
                            key={s}
                            onClick={() => setStatusFilter(s)}
                            className={cn("px-3 py-1 rounded text-xs font-medium border transition-colors", statusFilter === s ? "bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200")}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 uppercase mb-2">Priority</label>
                      <div className="flex flex-wrap gap-2">
                        {['All', 'High', 'Medium', 'Low'].map(p => (
                          <button 
                            key={p}
                            onClick={() => setPriorityFilter(p)}
                            className={cn("px-3 py-1 rounded text-xs font-medium border transition-colors", priorityFilter === p ? "bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200")}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Tickets List */}
        {filteredTickets.length > 0 ? (
          <div className="grid gap-4">
            {filteredTickets.map(ticket => (
              <div key={ticket.id} className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 hover:border-zinc-800 dark:hover:border-zinc-200 dark:dark:hover:border-zinc-200 dark:dark:dark:hover:border-zinc-700 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{ticket.id}</span>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-semibold uppercase tracking-wide border border-blue-500/20">
                        {ticket.team || "General"}
                      </span>
                      {ticket.priority && (
                        <span className={cn(
                          "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide border",
                          ticket.priority === 'High' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                          ticket.priority === 'Medium' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                          "bg-green-500/10 text-green-500 border-green-500/20"
                        )}>
                          {ticket.priority}
                        </span>
                      )}
                      {ticket.status === 'Open' ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-semibold uppercase tracking-wide border border-amber-500/20">
                          <Clock className="w-3 h-3" /> Open
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold uppercase tracking-wide border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" /> Resolved
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100">{ticket.title}</h3>
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                    {new Date(ticket.date).toLocaleDateString()}
                  </span>
                </div>
                
                <p className="text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-4 line-clamp-2">
                  {ticket.description}
                </p>

                <div className="flex items-center justify-between border-t border-zinc-100/50 dark:border-zinc-800/50 pt-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                      <User className="w-3 h-3 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">{ticket.user}</p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{ticket.email}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedTicket(ticket)}
                    className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-zinc-100 dark:border-zinc-800 rounded-2xl p-12 text-center bg-zinc-50/20 dark:bg-zinc-900/20">
            <Ticket className="w-12 h-12 text-zinc-200 dark:text-zinc-700 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-950 dark:text-white mb-2">No active tickets</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">Adjust filters or create a new ticket.</p>
          </div>
        )}
      </div>

      {/* Ticket Details Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/5 dark:bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl w-full max-w-2xl shadow-lg dark:shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-zinc-100/50 dark:border-zinc-800/50 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">Ticket {selectedTicket.id}</h2>
                    {selectedTicket.status === 'Open' ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-semibold uppercase tracking-wide border border-amber-500/20">
                        <Clock className="w-3 h-3" /> Open
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold uppercase tracking-wide border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" /> Resolved
                      </span>
                    )}
                  </div>
                  <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-sm">Created on {new Date(selectedTicket.date).toLocaleString()}</p>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300 transition-colors p-1 rounded-md hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800">&times;</button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-zinc-950 rounded-lg p-4 border border-zinc-100/50 dark:border-zinc-800/50">
                    <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 font-semibold uppercase tracking-wider block mb-1">Raised By</span>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />
                      <div>
                        <p className="text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{selectedTicket.user}</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{selectedTicket.email}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-zinc-950 rounded-lg p-4 border border-zinc-100/50 dark:border-zinc-800/50">
                    <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 font-semibold uppercase tracking-wider block mb-1">Assigned Team</span>
                    <p className="text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 capitalize">{selectedTicket.team || "Technical Support"}</p>
                    <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 font-semibold uppercase tracking-wider block mt-3 mb-1">Priority</span>
                    <p className={cn("text-sm font-medium", selectedTicket.priority === 'High' ? "text-red-400" : selectedTicket.priority === 'Medium' ? "text-yellow-400" : "text-green-400")}>
                      {selectedTicket.priority || "Medium"}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 mb-2">Issue Title</h4>
                  <p className="text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">{selectedTicket.title}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 mb-2">Description</h4>
                  <div className="bg-white dark:bg-zinc-950 rounded-lg p-4 border border-zinc-100/50 dark:border-zinc-800/50">
                    <p className="text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 whitespace-pre-wrap">{selectedTicket.description}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 mb-2">Internal Comments</h4>
                  <div className="bg-white dark:bg-zinc-950 rounded-lg border border-zinc-100/50 dark:border-zinc-800/50 overflow-hidden flex flex-col h-[250px]">
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {comments.map(comment => (
                        <div key={comment.id} className={cn("flex flex-col max-w-[80%]", comment.author === "Agent Smith" ? "ml-auto items-end" : "mr-auto items-start")}>
                          <div className="flex items-baseline gap-2 mb-1 mx-1">
                            <span className="text-xs font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">{comment.author}</span>
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{comment.role}</span>
                          </div>
                          <div className={cn("px-3 py-2 rounded-xl text-sm", comment.author === "Agent Smith" ? "bg-blue-600/20 text-blue-100 border border-blue-500/20 rounded-tr-sm" : "bg-zinc-100/50 dark:bg-zinc-800/50 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-700/50 rounded-tl-sm")}>
                            {comment.content}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-100/50 dark:border-zinc-800/50 flex gap-2">
                      <input 
                        type="text"
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAddComment()}
                        placeholder="Add an internal comment..."
                        className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-blue-500"
                      />
                      <button 
                        onClick={handleAddComment}
                        className="px-3 py-1.5 bg-blue-600 text-zinc-950 dark:text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-zinc-100/50 dark:border-zinc-800/50 flex justify-end gap-3 bg-zinc-50/50 dark:bg-zinc-900/50">
                <button onClick={() => setSelectedTicket(null)} className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 transition-colors">Close</button>
                {selectedTicket.status === 'Open' && (
                  <button onClick={() => handleResolveTicket(selectedTicket.id)} className="px-4 py-2 rounded-xl text-sm font-medium bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600/20 border border-emerald-500/20 transition-colors">
                    Mark as Resolved
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Ticket Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/5 dark:bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl w-full max-w-lg shadow-lg dark:shadow-2xl p-6">
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white mb-4">Create New Ticket</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1">About Ticket</label>
                  <input 
                    type="text" 
                    placeholder="Brief title of the issue"
                    value={ticketForm.title}
                    onChange={e => setTicketForm({...ticketForm, title: e.target.value})}
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1">Description</label>
                  <textarea 
                    placeholder="Provide details about the issue..."
                    rows={4}
                    value={ticketForm.description}
                    onChange={e => setTicketForm({...ticketForm, description: e.target.value})}
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1">Issue related to which team</label>
                  <select 
                    value={ticketForm.team}
                    onChange={e => setTicketForm({...ticketForm, team: e.target.value})}
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">Select a team</option>
                    <option value="tech">Technical Support</option>
                    <option value="billing">Billing & Subscriptions</option>
                    <option value="sales">Sales</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1">Priority</label>
                  <select 
                    value={ticketForm.priority}
                    onChange={e => setTicketForm({...ticketForm, priority: e.target.value})}
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">Select priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 transition-colors">Cancel</button>
                <button onClick={handleCreateTicket} className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 text-zinc-950 dark:text-white hover:bg-blue-500 transition-colors">Submit Ticket</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
