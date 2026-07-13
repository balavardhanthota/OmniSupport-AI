"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Edit3,
  Eye,
  GitCompare,
  MessageCircle,
  Search,
  User,
  CheckCircle2,
  Bot,
  History,
  ExternalLink
} from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import useMediaQuery from "@/hooks/useMediaQuery";
import MOCK_HISTORY from "@/lib/data/mock-history.json";

// We emulate the Tooltip since it was a relative import in old code. If it doesn't exist, we fallback.
const Tooltip = ({ children, text, direction }: { children: React.ReactNode, text: string, direction?: string }) => (
  <div className="group relative flex items-center justify-center">
    {children}
    <div className="absolute top-full mt-2 hidden group-hover:block px-2 py-1 bg-zinc-900 text-white text-xs rounded z-50 whitespace-nowrap">
      {text}
    </div>
  </div>
);

type PastEdit = {
  text: string;
  edited_at: string;
  edited_by: string;
};

interface ChatSession {
  id: string;
  customer_id: string;
  customer_name: string;
  past_bot_response: PastEdit[];
  user_input: string | null;
  bot_response: string | null;
  created_at: Date;
  updated_at: Date | null;
  is_edited: boolean;
  attention_ignored: boolean;
  ignored_by: string;
  order_reviewed_by_agent: boolean;
  chatId: string;
  is_submitted: boolean;
}

interface Customer {
  customer_id: string;
  customer_name: string;
  email: string;
}

export default function AIAgentHistoryPage() {
  const router = useRouter();
  const pathName = usePathname();
  
  // Base state
  const [userList, setUserList] = useState<Customer[]>([]);
  const [allSessions, setAllSessions] = useState<ChatSession[]>([]);
  
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatSession[]>([]);
  const [chatLoading, setChatLoading] = useState<boolean>(true);
  const [showEdits, setShowEdits] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showDiff, setShowDiff] = useState<Record<string, boolean>>({});
  const [expandedCard, setExpandedCard] = useState<Record<string, boolean>>({});
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  // Derive data from mock & localstorage
  useEffect(() => {
    let storedInteractions: any[] = [];
    let submittedInteractions: any[] = [];
    try {
      const stored = localStorage.getItem("ai_training_history");
      if (stored) storedInteractions = JSON.parse(stored);
      
      const submitted = localStorage.getItem("training_submitted");
      if (submitted) submittedInteractions = JSON.parse(submitted);
    } catch (e) {
      console.error(e);
    }
    
    // Build full list of interactions by merging MOCK_HISTORY with storedInteractions
    const interactionsMap = new Map<string, ChatSession>();
    
    MOCK_HISTORY.forEach(chat => {
      const aiDraft = chat.messages.find(m => m.role === 'ai_draft' && m.flagged);
      const agentCorrection = chat.messages.find(m => m.role === 'agent');
      const userMessage = chat.messages.find(m => m.role === 'user');

      if (aiDraft && agentCorrection && userMessage) {
        const isSubmitted = submittedInteractions.some(s => s.id === chat.id);
        interactionsMap.set(chat.id, {
          id: chat.id,
          customer_id: chat.userEmail || `user-${chat.userName}`,
          customer_name: chat.userName,
          user_input: userMessage.content,
          bot_response: agentCorrection.content,
          past_bot_response: [{
            text: aiDraft.content,
            edited_at: agentCorrection.timestamp || chat.date,
            edited_by: agentCorrection.agentName || "Agent"
          }],
          created_at: new Date(chat.date),
          updated_at: new Date(chat.date),
          is_edited: true,
          attention_ignored: false,
          ignored_by: "",
          order_reviewed_by_agent: true,
          chatId: chat.id,
          is_submitted: isSubmitted
        });
      }
    });
    
    // Add dynamically added interactions from local storage
    storedInteractions.forEach(item => {
      const isSubmitted = submittedInteractions.some(s => s.id === item.id);
      interactionsMap.set(item.id, {
        id: item.id,
        customer_id: `user-${item.user}`,
        customer_name: item.user,
        user_input: item.issue,
        bot_response: item.agentCorrection,
        past_bot_response: [{
          text: item.aiDraft,
          edited_at: item.date,
          edited_by: item.agentName || "Agent"
        }],
        created_at: new Date(item.date),
        updated_at: new Date(item.date),
        is_edited: true,
        attention_ignored: false,
        ignored_by: "",
        order_reviewed_by_agent: true,
        chatId: item.id,
        is_submitted: isSubmitted
      });
    });
    
    const interactions = Array.from(interactionsMap.values());
    setAllSessions(interactions);
    
    // Extract unique customers
    const uniqueCustomersMap = new Map<string, Customer>();
    interactions.forEach(sess => {
      if (!uniqueCustomersMap.has(sess.customer_id)) {
        uniqueCustomersMap.set(sess.customer_id, {
          customer_id: sess.customer_id,
          customer_name: sess.customer_name,
          email: sess.customer_id.includes('@') ? sess.customer_id : ""
        });
      }
    });
    setUserList(Array.from(uniqueCustomersMap.values()));
    setChatLoading(false);
  }, []);

  useEffect(() => {
    setChatHistory(
      selectedCustomer
        ? allSessions.filter((c) => c.customer_id === selectedCustomer)
        : allSessions
    );
  }, [selectedCustomer, allSessions]);

  const toggleCard = (id: string) => {
    setExpandedCard((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleCopy = (text: string, id: string): void => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleDiff = (id: string): void => {
    setShowDiff((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleEdits = (id: string): void => {
    setShowEdits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleViewChat = (chatId: string, messageId: string): void => {
    router.replace(`/chat`);
  };

  const handleAddToTraining = (session: ChatSession) => {
    if (window.confirm("Add this correction to training data?")) {
      alert("Your response has been submitted and recorded for training.");
      
      const existing = localStorage.getItem("training_submitted");
      const submitted = existing ? JSON.parse(existing) : [];
      submitted.push({ 
        id: session.id,
        user: session.customer_name,
        issue: session.user_input,
        aiDraft: session.past_bot_response[0]?.text,
        agentCorrection: session.bot_response,
        submittedAt: new Date().toISOString() 
      });
      localStorage.setItem("training_submitted", JSON.stringify(submitted));

      setAllSessions(prev => prev.map(s => s.id === session.id ? { ...s, is_submitted: true } : s));
    }
  };

  const filteredCustomers = userList?.filter(
    (customer) =>
      (customer.customer_name?.toLowerCase() || "").includes(
        searchQuery.toLowerCase()
      ) ||
      (customer.email?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  );

  const editedCount = allSessions.filter((m) => m.is_edited).length;

  return (
    <div className="flex h-[calc(100vh-64px)] w-full bg-white dark:bg-zinc-950">
      {/* LEFT - Customer Sidebar */}
      <aside className="w-[320px] shrink-0 bg-white/50 dark:bg-zinc-950/50 border-r border-zinc-100/50 dark:border-zinc-800/50 flex flex-col h-full overflow-y-auto scrollbar-hide z-10 hidden lg:flex">
        <div className="p-4 border-b border-zinc-100/50 dark:border-zinc-800/50 sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl z-20">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500/30 outline-none transition-all bg-white dark:bg-zinc-900 text-sm dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 shadow-sm"
            />
          </div>
        </div>

        <div className="p-3">
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-2">
              Customers
            </h3>
            {selectedCustomer && (
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="text-[10px] text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 font-medium"
              >
                Clear Filter
              </button>
            )}
          </div>
          <div className="space-y-1">
            <AnimatePresence>
              {filteredCustomers.map((customer, idx) => {
                const isSelected = selectedCustomer === customer.customer_id;
                return (
                  <motion.button
                    key={customer.customer_id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => setSelectedCustomer(customer.customer_id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg group transition-colors border ${
                      isSelected 
                        ? "bg-zinc-50 dark:bg-zinc-900 border-zinc-200/50 dark:border-zinc-700/50" 
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isSelected ? "bg-indigo-500" : "bg-zinc-300 dark:bg-zinc-600"}`} />
                      <span className={`truncate transition-colors ${isSelected ? "text-zinc-900 dark:text-zinc-100 font-medium" : "group-hover:text-zinc-900 dark:group-hover:text-zinc-200"}`}>
                        {customer.customer_name}
                      </span>
                    </div>
                    <span className={`text-xs shrink-0 truncate ml-2 ${isSelected ? "text-zinc-500 dark:text-zinc-400" : "text-zinc-400 dark:text-zinc-500"}`}>
                      {customer.email.split('@')[0]}
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </aside>

      {/* CENTER - Main Feed Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-zinc-950 relative">
        {/* Header */}
        <header className="h-[72px] flex items-center justify-between px-4 sm:px-6 border-b border-zinc-100/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10 shrink-0">
          <div className="flex flex-col">
            <h1 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              AI Training & Human-in-the-Loop Audit
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
              {selectedCustomer ? (
                <>
                  <span>Showing history for: <span className="font-medium text-zinc-700 dark:text-zinc-300">{userList.find(c => c.customer_id === selectedCustomer)?.customer_name}</span></span>
                  <span>•</span>
                  <span>{chatHistory.length} interactions</span>
                </>
              ) : (
                <>
                  <span>Global Audit Feed</span>
                  <span>•</span>
                  <span>{chatHistory.length} interactions</span>
                </>
              )}
            </p>
          </div>

          <div className="hidden sm:flex gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-sm">
              <MessageCircle className="w-4 h-4 text-zinc-400" />
              <div className="flex flex-col">
                <span className="text-[10px] text-zinc-500 uppercase font-bold leading-none mb-0.5">Flagged</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-none">{allSessions.length}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-sm">
              <Edit3 className="w-4 h-4 text-zinc-400" />
              <div className="flex flex-col">
                <span className="text-[10px] text-zinc-500 uppercase font-bold leading-none mb-0.5">Edited</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-none">{editedCount}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <div className="flex flex-col">
                <span className="text-[10px] text-zinc-500 uppercase font-bold leading-none mb-0.5">Submitted</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-none">{allSessions.filter(s => s.is_submitted).length}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Feed Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-zinc-50 dark:bg-zinc-950/50">
          <div className="max-w-4xl mx-auto">
            {chatLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-zinc-200 dark:bg-zinc-800 h-32 rounded-xl" />
                  </div>
                ))}
              </div>
            ) : chatHistory.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-[60vh] flex items-center justify-center"
              >
                <div className="text-center max-w-md">
                  <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800/80 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MessageCircle className="w-10 h-10 text-zinc-400 dark:text-zinc-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                    No Edited Messages
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    No flagged bot responses exist for this filter.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-6">
                <AnimatePresence>
                  {chatHistory.map((session, index) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className="group relative"
                    >
                      <div
                        className={`relative bg-white dark:bg-zinc-900 rounded-2xl border transition-all overflow-hidden ${
                          expandedCard[session.id]
                            ? "border-zinc-300 dark:border-zinc-700 shadow-md"
                            : "border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700"
                        }`}
                      >
                        <div
                          className={`bg-zinc-50/50 dark:bg-zinc-800/50 px-4 sm:px-6 py-3 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 
flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-2 
cursor-pointer transition-all duration-300 hover:bg-zinc-100 dark:hover:bg-zinc-800`}
                          onClick={() => toggleCard(session.id)}
                        >
                          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                              {getInitials(session.customer_name)}
                            </div>
                            
                            <div className="flex flex-col truncate">
                              <span className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                                {session.customer_name}
                              </span>
                              <div className="flex items-center gap-2 text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                <Calendar className="w-3 h-3" />
                                <span>{new Date(session.created_at).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>{new Date(session.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-3 flex-wrap">
                            {session.is_submitted ? (
                              <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 border border-emerald-200 dark:border-emerald-800/50 whitespace-nowrap">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Training Submitted
                              </span>
                            ) : session.is_edited && (
                              <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 flex items-center gap-1.5 border border-amber-200 dark:border-amber-800/50 whitespace-nowrap">
                                <Edit3 className="w-3.5 h-3.5" />
                                Needs Audit
                              </span>
                            )}

                            <motion.div
                              animate={{
                                rotate: expandedCard[session.id] ? 180 : 0,
                              }}
                              transition={{
                                duration: 0.3,
                                type: "spring",
                                stiffness: 200,
                              }}
                              className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors flex-shrink-0"
                            >
                              <ChevronDown className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                            </motion.div>
                          </div>
                        </div>

                        {!expandedCard[session.id] && (
                          <div className="px-4 py-4 md:px-6 md:py-5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                            <div className="space-y-4">
                              <div className="flex gap-3 group/item">
                                <div className="flex-shrink-0 pt-1">
                                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 dark:bg-indigo-500"></div>
                                </div>
                                <div className="flex-1">
                                  <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
                                    User Issue
                                  </p>
                                  <p className="text-sm text-zinc-900 dark:text-zinc-200 line-clamp-2 leading-relaxed font-medium">
                                    {session.user_input}
                                  </p>
                                </div>
                              </div>

                              {session.bot_response && (
                                <div className="flex gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/50 group/item">
                                  <div className="flex-shrink-0 pt-1">
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 dark:bg-emerald-500"></div>
                                  </div>
                                  <div className="flex-1">
                                    <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">
                                      Agent Resolution
                                    </p>
                                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed group-hover/item:text-zinc-900 dark:group-hover/item:text-zinc-100 transition-colors">
                                      {session.bot_response.length > 120
                                        ? `${session.bot_response.substring(0, 120)}...`
                                        : session.bot_response}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        <AnimatePresence initial={false}>
                          {expandedCard[session.id] && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.3,
                                ease: "easeInOut",
                              }}
                              className="overflow-hidden bg-white dark:bg-zinc-950 text-xs sm:text-sm"
                            >
                              {session.user_input && (
                                <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                                  <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                                      <User className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2 mb-2">
                                        <span className="font-bold text-zinc-800 dark:text-zinc-200">
                                          User Request
                                        </span>
                                        <button
                                          onClick={() =>
                                            handleCopy(
                                              session.user_input || "",
                                              `user-${session.id}`
                                            )
                                          }
                                          className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors"
                                          type="button"
                                          title="Copy user input"
                                        >
                                          {copiedId ===
                                          `user-${session.id}` ? (
                                            <Check className="w-4 h-4 text-emerald-600" />
                                          ) : (
                                            <Copy className="w-4 h-4 text-zinc-400" />
                                          )}
                                        </button>
                                      </div>

                                      <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed break-words whitespace-pre-wrap">
                                        {session.user_input}
                                      </p>
                                    </div>

                                    <div className="flex-shrink-0">
                                      {session.bot_response &&
                                        session.past_bot_response.length >
                                          0 && (
                                          <button
                                            onClick={() =>
                                              toggleDiff(session.id)
                                            }
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                                              showDiff[session.id]
                                                ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 shadow-sm"
                                                : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700"
                                            }`}
                                            type="button"
                                          >
                                            <GitCompare className="w-3.5 h-3.5" />
                                            {showDiff[session.id]
                                              ? "Hide Diff"
                                              : "Compare Versions"}
                                          </button>
                                        )}
                                    </div>
                                  </div>
                                </div>
                              )}

                              {showDiff[session.id] &&
                                session.past_bot_response?.length > 0 && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="m-4 sm:m-6 p-4 sm:p-5 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
                                  >
                                    <h4 className="font-bold text-zinc-800 dark:text-zinc-200 mb-4 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                                      <GitCompare className="w-4 h-4 text-zinc-500" />
                                      AI Draft vs. Agent Correction
                                    </h4>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                      <div className="bg-red-50/50 dark:bg-red-950/20 p-4 rounded-lg border border-red-100 dark:border-red-900/30">
                                        <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
                                          <AlertCircle className="w-4 h-4" />
                                          ORIGINAL AI DRAFT
                                        </p>
                                        <p className="text-sm text-red-700/80 dark:text-red-300/80 line-through leading-relaxed">
                                          {session.past_bot_response[
                                            session.past_bot_response.length -
                                              1
                                          ]?.text?.trim()}
                                        </p>
                                      </div>
                                      <div className="bg-emerald-50/50 dark:bg-emerald-950/20 p-4 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                                        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-2">
                                          <Check className="w-4 h-4" />
                                          HUMAN CORRECTION
                                        </p>
                                        <p className="text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed break-words whitespace-pre-wrap">
                                          {session.bot_response?.trim()}
                                        </p>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}

                              <div className="p-4 sm:p-6 space-y-4">
                                {!showDiff[session.id] &&
                                  session.past_bot_response &&
                                  session.past_bot_response.length > 0 && (
                                    <div className="flex items-start gap-4 px-4 py-3 bg-red-50/30 dark:bg-red-950/10 rounded-xl border border-red-100 dark:border-red-900/20 hover:border-red-200 transition-colors">
                                      <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                                        <Bot className="w-4 h-4 text-red-600 dark:text-red-400" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2">
                                          <span className="font-bold text-red-700 dark:text-red-400">
                                            Original AI Draft (Flagged)
                                          </span>
                                          <button
                                            onClick={() =>
                                              handleCopy(
                                                session.past_bot_response[
                                                  session.past_bot_response
                                                    .length - 1
                                                ]?.text || "",
                                                `original-${session.id}`
                                              )
                                            }
                                            className="p-1 hover:bg-red-100 dark:hover:bg-red-900/50 rounded transition-colors"
                                            type="button"
                                          >
                                            {copiedId ===
                                            `original-${session.id}` ? (
                                              <Check className="w-4 h-4 text-emerald-600" />
                                            ) : (
                                              <Copy className="w-4 h-4 text-zinc-400" />
                                            )}
                                          </button>
                                        </div>
                                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed line-through opacity-60 break-words whitespace-pre-wrap">
                                          {session.past_bot_response[
                                            session.past_bot_response.length -
                                              1
                                          ]?.text.trim()}
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                {!showDiff[session.id] &&
                                  session.bot_response && (
                                    <div className="flex items-start gap-4 px-4 py-3 bg-emerald-50/30 dark:bg-emerald-950/10 rounded-xl border border-emerald-100 dark:border-emerald-900/20 hover:border-emerald-200 transition-colors">
                                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                                        <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2">
                                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                            Agent Correction
                                          </span>
                                          <button
                                            onClick={() =>
                                              handleCopy(
                                                session.bot_response || "",
                                                `current-${session.id}`
                                              )
                                            }
                                            className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 rounded transition-colors"
                                            type="button"
                                          >
                                            {copiedId ===
                                            `current-${session.id}` ? (
                                              <Check className="w-4 h-4 text-emerald-600" />
                                            ) : (
                                              <Copy className="w-4 h-4 text-zinc-400" />
                                            )}
                                          </button>
                                        </div>
                                        <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed break-words whitespace-pre-wrap">
                                          {session.bot_response?.trim()}
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                <div className="pt-4 mt-2">
                                  <div className="flex justify-between items-center">
                                    <button
                                      onClick={() =>
                                        toggleEdits(session.id)
                                      }
                                      className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                                      type="button"
                                    >
                                      {showEdits[session.id] ? (
                                        <>
                                          <ChevronUp className="w-4 h-4" />
                                          Hide Edit History (
                                          {session.past_bot_response.length}
                                          )
                                        </>
                                      ) : (
                                        <>
                                          <History className="w-4 h-4" />
                                          View Edit History (
                                          {session.past_bot_response.length}
                                          )
                                        </>
                                      )}
                                    </button>
                                    
                                    <div className="flex items-center gap-3">
                                      {!session.is_submitted && (
                                        <motion.button
                                          whileHover={{ scale: 1.02 }}
                                          whileTap={{ scale: 0.98 }}
                                          onClick={() => handleAddToTraining(session)}
                                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-sm transition-colors flex items-center gap-2"
                                          type="button"
                                        >
                                          <CheckCircle2 className="w-4 h-4" />
                                          Submit for Training
                                        </motion.button>
                                      )}
                                      <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() =>
                                          handleViewChat(
                                            session.chatId,
                                            session.id
                                          )
                                        }
                                        className="px-4 py-2 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors flex items-center gap-2 shadow-sm"
                                        type="button"
                                      >
                                        <ExternalLink className="w-4 h-4" />
                                        Open Chat
                                      </motion.button>
                                    </div>
                                  </div>

                                  <AnimatePresence>
                                    {showEdits[session.id] && (
                                      <motion.div
                                        initial={{
                                          opacity: 0,
                                          height: 0,
                                        }}
                                        animate={{
                                          opacity: 1,
                                          height: "auto",
                                        }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="space-y-3 mt-4 overflow-hidden"
                                      >
                                        {session.past_bot_response
                                          .sort(
                                            (a, b) =>
                                              new Date(
                                                a.edited_at
                                              ).getTime() -
                                              new Date(
                                                b.edited_at
                                              ).getTime()
                                          )
                                          .map((edit, idx) => (
                                            <div
                                              key={idx}
                                              className="p-4 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-lg border border-zinc-200 dark:border-zinc-800"
                                            >
                                              <div className="flex items-center justify-between mb-3 border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">
                                                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                                                  <Edit3 className="w-3.5 h-3.5 text-zinc-400" />
                                                  Edit Revision #{idx + 1}
                                                </span>
                                                <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                                                  <span>
                                                    {new Date(
                                                      edit.edited_at
                                                    ).toLocaleString()}
                                                  </span>
                                                  {edit.edited_by && (
                                                    <span className="font-medium px-2 py-0.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                                                      {
                                                        edit.edited_by.split(
                                                          "@"
                                                        )[0]
                                                      }
                                                    </span>
                                                  )}
                                                </div>
                                              </div>
                                              <p className="text-xs text-zinc-600 dark:text-zinc-400 line-through opacity-70 break-words whitespace-pre-wrap">
                                                {edit.text?.trim()}
                                              </p>
                                            </div>
                                          ))}
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              </div>

                              <div className="bg-zinc-50 dark:bg-zinc-900/50 px-4 sm:px-6 py-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                                <div className="flex items-center gap-3 flex-wrap min-w-0">
                                  {session.updated_at && (
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <Clock className="w-3.5 h-3.5" />
                                      <span className="truncate">
                                        Last Updated:{" "}
                                        <span className="font-medium text-zinc-700 dark:text-zinc-300">
                                          {new Date(
                                            session.updated_at
                                          ).toLocaleString()}
                                        </span>
                                      </span>
                                    </div>
                                  )}
                                </div>

                                <div className="flex items-center gap-4">
                                  {session.past_bot_response?.length > 0 && (
                                    <span className="truncate">
                                      Edited by:{" "}
                                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                                        {session.past_bot_response[
                                          session.past_bot_response.length - 1
                                        ]?.edited_by?.split("@")[0] ||
                                          "Unknown"}
                                      </span>
                                    </span>
                                  )}

                                  {session.order_reviewed_by_agent && (
                                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-500 font-medium">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Reviewed
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
