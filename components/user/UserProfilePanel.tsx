"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, Shield, Search, BookOpen, Clock, CheckCircle2, FileText, Copy, Share2, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

type Article = {
  title: string;
  content: string;
  readTime?: string;
  category?: string;
};

const ARTICLES_DATA: Article[] = [
    {
        "title": "Printing Documents from Odoo on Windows",
        "content": "<h3 data-heading-link-id=\"1526835846969\" data-oe-version=\"2.0\" data-last-history-steps=\"3073259842155978\"><br></h3><h3 data-heading-link-id=\"1462022242205\">Overview</h3><p>This article guides users on printing invoices, reports, and documents from Odoo on Windows.</p><h3 data-heading-link-id=\"912143137922\">Step-by-Step Printing Guide</h3><ol>\n<li><p>Open document in Odoo</p></li>\n<li><p>Click <strong>Print</strong></p></li>\n<li><p>Select printer</p></li>\n<li><p>Click <strong>Print</strong></p></li></ol><h3 data-heading-link-id=\"332865730102\">Common Printing Issues</h3><table class=\"table table-bordered o_table\"><tbody><tr><th>Issue</th><th>Fix</th></tr><tr><td>Printer not detected</td><td>Reconnect printer</td></tr><tr><td>Blank print</td><td>Update printer driver</td></tr></tbody></table>"
    },
    {
        "title": "Managing Notifications & Messages Workflow in Odoo on Windows",
        "content": "<h3 data-heading-link-id=\"20762624433\" data-oe-version=\"2.0\" data-last-history-steps=\"1964624146457951\">Overview</h3><p>Learn how to manage Odoo notifications without disrupting workflow.</p><h3 data-heading-link-id=\"405008478783\">Steps</h3><ol>\n<li><p>Enable browser notifications</p></li>\n<li><p>Configure Odoo Discuss settings</p></li>\n<li><p>Avoid notification overload</p></li></ol>"
    },
    {
        "title": "Handling File-Based Workflows in Odoo on Windows",
        "content": "<h3 data-heading-link-id=\"1244619088725\" data-oe-version=\"2.0\" data-last-history-steps=\"3043285760160511\">Overview</h3><p>Many Odoo workflows involve uploading, downloading, and managing files.</p><h3 data-heading-link-id=\"1447256365121\">Common File Workflows</h3><ul>\n<li><p>Uploading invoices</p></li>\n<li><p>Downloading reports</p></li>\n<li><p>Attaching documents to records</p></li>\n</ul><h3 data-heading-link-id=\"414447212270\">Step-by-Step Upload Flow</h3><ol>\n<li><p>Click <strong>Attach</strong></p></li>\n<li><p>Select file from Windows folder</p></li>\n<li><p>Upload and save record</p></li></ol>"
    },
    {
        "title": "Fixing Odoo Workflow Interruptions Due to Windows Updates",
        "content": "<h3 data-heading-link-id=\"640054477234\" data-oe-version=\"2.0\" data-last-history-steps=\"1015535089877790\">Overview</h3><p>Windows updates may interrupt ongoing Odoo work.</p><h3 data-heading-link-id=\"817619664027\">Prevention Steps</h3><ol>\n<li><p>Save work frequently</p></li>\n<li><p>Pause updates during working hours</p></li>\n<li><p>Restart system after updates</p></li></ol>"
    }
];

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

export function UserProfilePanel({ 
  user = "Select a Chat", 
  email = "N/A", 
  plan = "Standard Plan",
  onStartTicketChat
}: { 
  user?: string; 
  email?: string; 
  plan?: string;
  onStartTicketChat?: (ticket: TicketType) => void;
}) {
  const [userTickets, setUserTickets] = useState<TicketType[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isShared, setIsShared] = useState(false);

  const handleCopyText = async () => {
    if (!selectedArticle) return;
    await navigator.clipboard.writeText(selectedArticle.content.replace(/<[^>]+>/g, ''));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleShareLink = () => {
    if (!selectedArticle) return;
    setIsShared(true);
    setTimeout(() => setIsShared(false), 2000);
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem("vpn_tickets");
      if (stored) {
        const allTickets: TicketType[] = JSON.parse(stored);
         
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUserTickets(allTickets.filter(t => t.user === user));
      } else {
         
        setUserTickets([]);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  // Generate deterministic mock stats based on user name for fields we don't have
  const nameHash = user.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const phone = `+1 555-${(1000 + (nameHash % 9000)).toString().padStart(4, '0')}`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const memberSince = `${months[nameHash % 12]} 202${(nameHash % 4) + 1}`;
  
  const totalTickets = userTickets.length;
  const totalResolved = userTickets.filter(t => t.status === "Resolved").length;

  return (
    <aside className="w-[320px] shrink-0 bg-white dark:bg-zinc-950 border-l border-zinc-100/50 dark:border-zinc-800/50 flex flex-col h-full overflow-y-auto scrollbar-hide">
      
      {/* Profile Header */}
      <div className="p-6 border-b border-zinc-100/50 dark:border-zinc-800/50 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-zinc-100 dark:from-zinc-800 to-zinc-200 dark:to-zinc-700 flex items-center justify-center border-4 border-white dark:border-zinc-950 shadow-xl">
            <User className="w-8 h-8 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />
          </div>
          <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-zinc-950 rounded-full" />
        </div>
        <h3 className="text-lg font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-1">{user}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 mb-3">{email}</p>
        
        <div className="flex items-center gap-2 mt-3">
          <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border",
            plan.includes("Premium") ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-zinc-500/10 dark:bg-zinc-500/10 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 border-zinc-500/20 dark:border-zinc-500/20"
          )}>
            <Shield className="w-3 h-3" /> {plan}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wide border border-emerald-500/20">
            Active
          </span>
        </div>
        
        {/* User Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mt-5 w-full text-left">
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg p-2.5">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider block mb-0.5">Phone</span>
            <span className="text-xs text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 font-medium">{phone}</span>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg p-2.5">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider block mb-0.5">Member Since</span>
            <span className="text-xs text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 font-medium">{memberSince}</span>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg p-2.5">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider block mb-0.5">Total Tickets</span>
            <span className="text-xs text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 font-medium">{totalTickets}</span>
          </div>
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg p-2.5">
            <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider block mb-0.5">Total Resolved</span>
            <span className="text-xs text-emerald-400 font-medium">{totalResolved}</span>
          </div>
        </div>
      </div>

      {/* Details Sections */}
      <div className="flex-1 p-4 space-y-6">
        
        {/* User Tickets */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">User Tickets</h4>
            <button className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors">New Ticket</button>
          </div>
          <div className="space-y-2">
            {userTickets.length > 0 ? userTickets.map(ticket => (
              <div 
                key={ticket.id} 
                onClick={() => setSelectedTicket(ticket)}
                className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100/80 dark:border-zinc-800/80 rounded-lg p-3 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{ticket.id}</span>
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 group-hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">
                    {new Date(ticket.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 mb-2 leading-tight">{ticket.title}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {ticket.priority && (
                    <span className={cn(
                      "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium border",
                      ticket.priority === 'High' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                      ticket.priority === 'Medium' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      "bg-green-500/10 text-green-500 border-green-500/20"
                    )}>
                      <span className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        ticket.priority === 'High' ? "bg-red-500" :
                        ticket.priority === 'Medium' ? "bg-yellow-500" :
                        "bg-green-500"
                      )} />
                      {ticket.priority}
                    </span>
                  )}
                  {ticket.status === 'Open' ? (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-medium border border-amber-500/20">
                      <Clock className="w-2.5 h-2.5" /> Open
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-medium border border-emerald-500/20">
                      <CheckCircle2 className="w-2.5 h-2.5" /> Resolved
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-[10px] font-medium">
                    {ticket.team || "Tech Support"}
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 text-center py-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-100/80 dark:border-zinc-800/80">No tickets found for this user.</p>
            )}
          </div>
        </div>

        <div className="w-full h-px bg-zinc-100/50 dark:bg-zinc-800/50 my-2" />

        {/* Documentation Section */}
        <div className="space-y-3 flex-1 flex flex-col">
          <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">Suggested Documentation</h4>
          
          <div className="relative mb-2">
            <Search className="w-3 h-3 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search docs..." 
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            />
          </div>

          <div className="space-y-2 flex-1 overflow-y-auto min-h-[200px]">
            {ARTICLES_DATA.map((article, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedArticle(article)}
                className="bg-zinc-50/40 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 rounded-lg p-3 group cursor-pointer hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 transition-colors"
              >
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="text-sm font-medium text-zinc-950 dark:text-zinc-200 group-hover:text-blue-500 dark:group-hover:text-blue-400 leading-snug">{article.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/5 dark:bg-black/50 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl shadow-lg dark:shadow-2xl max-w-md w-full overflow-hidden"
          >
            <div className="flex justify-between items-center p-4 border-b border-zinc-100/50 dark:border-zinc-800/50">
              <div>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">Ticket {selectedTicket.id}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{new Date(selectedTicket.date).toLocaleDateString()} • {selectedTicket.team || "Tech Support"}</p>
              </div>
              <button 
                onClick={() => setSelectedTicket(null)}
                className="p-1.5 rounded-md hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200 transition-colors"
              >
                &times;
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider mb-1">Issue</h4>
                <p className="text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{selectedTicket.title}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider mb-1">Description</h4>
                <p className="text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 whitespace-pre-wrap">{selectedTicket.description || "No detailed description provided for this ticket."}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider mb-1">Status & Priority</h4>
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50">
                    {selectedTicket.status === 'Open' ? (
                      <span className="flex items-center gap-1.5 text-xs text-amber-500 font-medium">
                        <Clock className="w-3.5 h-3.5" /> Open
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
                      </span>
                    )}
                  </div>
                  {selectedTicket.priority && (
                    <div className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-1 rounded border text-xs font-medium",
                      selectedTicket.priority === 'High' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                      selectedTicket.priority === 'Medium' ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
                      "bg-green-500/10 text-green-500 border-green-500/20"
                    )}>
                      {selectedTicket.priority}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-zinc-100/50 dark:border-zinc-800/50 flex justify-end gap-2">
              <button 
                onClick={() => setSelectedTicket(null)}
                className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
              >
                Close
              </button>
              {onStartTicketChat && (
                <button 
                  onClick={() => {
                    onStartTicketChat(selectedTicket);
                    setSelectedTicket(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors"
                >
                  Start Chat
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Article Details Modal */}
      <AnimatePresence>
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/5 dark:bg-black/50 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl dark:shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[85vh]"
          >
            <div className="flex justify-between items-center p-4 border-b border-zinc-100/50 dark:border-zinc-800/50 shrink-0">
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white pr-4">{selectedArticle.title}</h3>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div 
              className="p-6 overflow-y-auto max-w-none 
                         [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-zinc-900 dark:[&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-3 [&_h3:first-child]:mt-0
                         [&_p]:text-sm [&_p]:text-zinc-600 dark:[&_p]:text-zinc-300 [&_p]:mb-4 [&_p]:leading-relaxed
                         [&_ol]:list-decimal [&_ol]:ml-5 [&_ol]:mb-5 
                         [&_ol_li]:text-sm [&_ol_li]:text-zinc-600 dark:[&_ol_li]:text-zinc-300 [&_ol_li]:mb-2 [&_ol_li]:pl-1
                         [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mb-5 
                         [&_ul_li]:text-sm [&_ul_li]:text-zinc-600 dark:[&_ul_li]:text-zinc-300 [&_ul_li]:mb-2 [&_ul_li]:pl-1
                         [&_table]:w-full [&_table]:mb-6 [&_table]:text-sm [&_table]:text-left 
                         [&_th]:border-b [&_th]:border-zinc-200 dark:[&_th]:border-zinc-700 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-zinc-900 dark:[&_th]:text-zinc-200 
                         [&_td]:border-b [&_td]:border-zinc-100 dark:[&_td]:border-zinc-800/50 [&_td]:py-3 [&_td]:text-zinc-600 dark:[&_td]:text-zinc-300
                         [&_strong]:font-semibold [&_strong]:text-zinc-900 dark:[&_strong]:text-white" 
              dangerouslySetInnerHTML={{ __html: selectedArticle.content }} 
            />
            <div className="p-4 border-t border-zinc-100/50 dark:border-zinc-800/50 flex justify-end gap-2 shrink-0">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium"
              >
                Close
              </button>
              <button 
                onClick={handleCopyText}
                className="px-4 py-2 flex items-center gap-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors font-medium min-w-[120px] justify-center"
              >
                {isCopied ? <><Check className="w-4 h-4 text-emerald-500" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Text</>}
              </button>
              <button 
                onClick={handleShareLink}
                className={cn("px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-medium transition-colors min-w-[120px] justify-center", isShared ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-blue-600 hover:bg-blue-500 text-white")}
              >
                {isShared ? <><Check className="w-4 h-4" /> Shared!</> : <><Share2 className="w-4 h-4" /> Share Link</>}
              </button>
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>

    </aside>
  );
}
