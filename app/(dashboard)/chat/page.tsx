"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Paperclip, Smile, Image as ImageIcon,
  MoreVertical, Bot, User, Zap, RefreshCw, Edit3,
  MessageSquareShare, Ticket, Phone, MessageCircle,
  ExternalLink, Search, Clock, Shield, CheckCircle2,
  Users, UserPlus, Headset, Inbox, History
} from "lucide-react";
import { UserProfilePanel } from "@/components/user/UserProfilePanel";
import { CHAT_SUGGESTIONS } from "@/lib/constants/chat-suggestions";
import { cn } from "@/lib/utils";

const INITIAL_QUEUED_CHATS = [
  { id: "q1", name: "Suresh Kumar", time: "1m", issue: "Unable to connect from Dubai", email: "suresh@example.com", plan: "Premium Plan" },
  { id: "q2", name: "Priya Singh", time: "4m", issue: "Billing double charged", email: "priya@example.com", plan: "Standard Plan" },
];

const INITIAL_ACTIVE_CHATS = [
  { id: "c1", name: "Raveendra Tsss", time: "12m" },
  { id: "c2", name: "Alex Morgan", time: "1h" },
  { id: "c3", name: "Surekha Devi", time: "2h" },
];

const HISTORY_CHATS = [
  { id: "h1", name: "Pranitha V", time: "5h" },
  { id: "h2", name: "Naga Babu", time: "1d" },
];

const MOCK_CHATS_DATA: Record<string, { user: string, email: string, plan: string, messages: any[], aiDraft?: string }> = {
  "c1": {
    user: "Raveendra Tsss",
    email: "raveendra@example.com",
    plan: "Premium Plan",
    messages: [
      { id: 1, role: "user", content: "Hi, I'm trying to connect to the US East server but it keeps dropping after 5 minutes.", time: "10:42 AM" }
    ],
    aiDraft: "I understand you're facing connection drops on the US East server. Let me help you troubleshoot this issue step-by-step. First, please ensure you are using the latest version of the GarudaVPN client, as older versions might have compatibility issues with our updated servers. Second, try switching your connection protocol from WireGuard to OpenVPN (TCP) in the Advanced Settings menu, as some ISPs aggressively block UDP traffic. If the issue persists, we may need to review your connection logs to identify the exact cause of the drops."
  },
  "c2": {
    user: "Alex Morgan",
    email: "alex@example.com",
    plan: "Premium Plan",
    messages: [
      { id: 1, role: "user", content: "My app crashes on launch.", time: "11:00 AM" }
    ]
  },
  "c3": {
    user: "Surekha Devi",
    email: "surekha@example.com",
    plan: "Standard Plan",
    messages: [
      { id: 1, role: "user", content: "I have a billing inquiry regarding my last invoice.", time: "2h ago" }
    ]
  },
  "q1": {
    user: "Suresh Kumar",
    email: "suresh@example.com",
    plan: "Premium Plan",
    messages: [
      { id: 1, role: "user", content: "Unable to connect from Dubai", time: "1m ago" }
    ]
  },
  "q2": {
    user: "Priya Singh",
    email: "priya@example.com",
    plan: "Standard Plan",
    messages: [
      { id: 1, role: "user", content: "I was double charged on my last bill", time: "4m ago" }
    ]
  },
  "h1": {
    user: "Pranitha V",
    email: "pranitha@example.com",
    plan: "Premium Plan",
    messages: [
      { id: 1, role: "user", content: "Windows app keeps dropping connection.", time: "5h ago" }
    ]
  },
  "h2": {
    user: "Naga Babu",
    email: "naga@example.com",
    plan: "Free Plan",
    messages: [
      { id: 1, role: "user", content: "How do I request a refund?", time: "1d ago" }
    ]
  }
};

export default function ChatPage() {
  const [activeChatId, setActiveChatId] = useState<string | null>("c1");
  const [chatState, setChatState] = useState(MOCK_CHATS_DATA);
  const [activeChats, setActiveChats] = useState(INITIAL_ACTIVE_CHATS);
  const [queuedChats, setQueuedChats] = useState(INITIAL_QUEUED_CHATS);
  const [historyChats, setHistoryChats] = useState(HISTORY_CHATS);
  
  const [showEndChatConfirm, setShowEndChatConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0);
  
  const [showTransferMenu, setShowTransferMenu] = useState(false);
  const [transferTarget, setTransferTarget] = useState<string | null>(null);

  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketForm, setTicketForm] = useState({ title: "", description: "", team: "", priority: "" });

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const currentChat = activeChatId ? chatState[activeChatId] : null;
  const isQueued = queuedChats.some(q => q.id === activeChatId);
  const isHistory = historyChats.some(h => h.id === activeChatId);

  // Handle Predictive Text Autocomplete
  useEffect(() => {
    if (message.trim().length > 1) {
      const filtered = CHAT_SUGGESTIONS.filter(suggestion => 
        suggestion.toLowerCase().startsWith(message.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
      setActiveSuggestionIndex(0);
    } else {
      setSuggestions([]);
    }
  }, [message]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveSuggestionIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveSuggestionIndex(prev => (prev > 0 ? prev - 1 : prev));
      } else if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
        setMessage(suggestions[activeSuggestionIndex] + " ");
        setSuggestions([]);
        inputRef.current?.focus();
      }
    } else if (e.key === "Enter" && e.metaKey) {
      handleSendMessage();
    }
  };

  const handleEndChat = () => {
    if (!activeChatId) return;
    setShowEndChatConfirm(true);
  };

  const confirmEndChat = () => {
    if (!activeChatId) return;
    
    // Check if it's in active chats
    const chatToMove = activeChats.find(c => c.id === activeChatId);
    if (chatToMove) {
      setActiveChats(prev => prev.filter(c => c.id !== activeChatId));
      setHistoryChats(prev => [chatToMove, ...prev]);
    }
    
    // Check if it's in queued chats
    const queuedChatToMove = queuedChats.find(c => c.id === activeChatId);
    if (queuedChatToMove) {
      setQueuedChats(prev => prev.filter(c => c.id !== activeChatId));
      setHistoryChats(prev => [{ ...queuedChatToMove, name: queuedChatToMove.name }, ...prev]);
    }

    setActiveChatId(null);
    setShowEndChatConfirm(false);
  };

  const handleApplySuggestion = (suggestion: string) => {
    setMessage(suggestion + " ");
    setSuggestions([]);
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion + " ");
    setSuggestions([]);
    inputRef.current?.focus();
  };

  const handleSendMessage = () => {
    if (!message.trim() || !activeChatId || isQueued) return;
    setChatState(prev => {
      const updated = { ...prev };
      if (!updated[activeChatId]) return updated;
      updated[activeChatId].messages.push({
        id: crypto.randomUUID(),
        role: "agent",
        content: message.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      return updated;
    });
    setMessage("");
  };

  const handleAIAssist = () => {
    if (!activeChatId || isQueued) return;
    setMessage("Based on your issue, I'd recommend checking the WireGuard settings in your app...");
  };

  const handleCreateTicket = () => {
    if (!activeChatId || isQueued) return;
    setShowTicketModal(true);
  };

  const handleTransferConfirm = () => {
    if (!activeChatId || !transferTarget) return;
    
    // Move chat to history
    const chatToMove = activeChats.find(c => c.id === activeChatId) || queuedChats.find(q => q.id === activeChatId);
    if (chatToMove) {
      setHistoryChats(prev => [{ id: chatToMove.id, name: chatToMove.name, time: "Just now" }, ...prev]);
    }

    setActiveChats(prev => prev.filter(c => c.id !== activeChatId));
    setQueuedChats(prev => prev.filter(q => q.id !== activeChatId));
    setActiveChatId(null);
    setTransferTarget(null);
    setShowTransferMenu(false);
  };

  const handleAcceptQueued = () => {
    if (!activeChatId) return;
    const chatToMove = queuedChats.find(q => q.id === activeChatId);
    if (chatToMove) {
      setQueuedChats(prev => prev.filter(q => q.id !== activeChatId));
      setActiveChats(prev => [{ id: chatToMove.id, name: chatToMove.name, time: "Just now" }, ...prev]);
    }
  };

  const handleApproveDraft = () => {
    if (!currentChat?.aiDraft || !activeChatId) return;
    setChatState(prev => {
      const updated = { ...prev };
      updated[activeChatId] = { ...updated[activeChatId] };
      updated[activeChatId].messages = [...updated[activeChatId].messages];
      updated[activeChatId].messages.push({
        id: crypto.randomUUID(),
        role: "agent",
        content: updated[activeChatId].aiDraft as string,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      updated[activeChatId].aiDraft = undefined;
      return updated;
    });
  };

  const handleEditDraft = () => {
    if (!currentChat?.aiDraft || !activeChatId) return;
    
    // Log interaction to AI Training History
    try {
      const existingStr = localStorage.getItem("ai_training_history");
      const existing = existingStr ? JSON.parse(existingStr) : [];
      
      const newTrainingEvent = {
        id: "log_" + Date.now(),
        date: new Date().toISOString(),
        user: currentChat.user,
        issue: currentChat.messages[0]?.content || "Unknown Issue",
        userMessage: currentChat.messages[0]?.content || "",
        aiDraft: currentChat.aiDraft,
        agentCorrection: "Pending correction by agent...",
        agentName: "Agent Smith" // Currently active mock agent
      };
      
      localStorage.setItem("ai_training_history", JSON.stringify([newTrainingEvent, ...existing]));
    } catch (e) {
      console.error(e);
    }
    
    setMessage(currentChat.aiDraft);
    setChatState(prev => {
      const updated = { ...prev };
      updated[activeChatId] = { ...updated[activeChatId] };
      updated[activeChatId].aiDraft = undefined;
      return updated;
    });
    inputRef.current?.focus();
  };

  const handleRegenerateDraft = () => {
    if (!activeChatId) return;
    setChatState(prev => {
      const updated = { ...prev };
      updated[activeChatId].aiDraft = "Here is a regenerated response. Have you tried reinstalling the application?";
      return updated;
    });
  };

  return (
    <div className="flex h-full w-full bg-white dark:bg-zinc-950">
      
      {/* LEFT - Chat Sidebar & User Info */}
      <aside className="w-[320px] shrink-0 bg-white/50 dark:bg-zinc-950/50 border-r border-zinc-100/50 dark:border-zinc-800/50 flex flex-col h-full overflow-y-auto scrollbar-hide z-10">
        <div className="p-4 border-b border-zinc-100/50 dark:border-zinc-800/50 sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl z-20">
          <div className="relative mb-4">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" />
            <input 
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            />
          </div>
          

        </div>

        <div className="p-3 space-y-4">
          
          {/* Queued Chats */}
          {queuedChats.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-3 mb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">
                <Inbox className="w-3 h-3" /> Queued ({queuedChats.length})
              </div>
              <div className="space-y-0.5">
                {queuedChats.map(chat => (
                  <button 
                    key={chat.id} 
                    onClick={() => setActiveChatId(chat.id)}
                    className={cn("w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg group transition-colors border", activeChatId === chat.id ? "bg-amber-500/10 border-amber-500/20 text-amber-100" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 border-transparent")}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", activeChatId === chat.id ? "bg-amber-500" : "bg-amber-500/50")} />
                      <span className="truncate font-medium">{chat.name}</span>
                    </div>
                    <span className="text-xs shrink-0 opacity-60">{chat.time}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Chats */}
          <div>
            <div className="flex items-center gap-2 px-3 mb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">
              <MessageCircle className="w-3 h-3" /> Active Chats
            </div>
            <div className="space-y-0.5">
              {activeChats.map(chat => (
                <button 
                  key={chat.id} 
                  onClick={() => setActiveChatId(chat.id)}
                  className={cn("w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg group transition-colors border", activeChatId === chat.id ? "bg-zinc-50 dark:bg-zinc-900 border-zinc-200/50 dark:border-zinc-700/50" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 border-transparent")}
                >
                  <div className="flex items-center gap-2 truncate">
                    <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", activeChatId === chat.id ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-700")} />
                    <span className={cn("truncate transition-colors", activeChatId === chat.id ? "text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 font-medium" : "group-hover:text-zinc-800 dark:hover:text-zinc-200")}>{chat.name}</span>
                  </div>
                  <span className={cn("text-xs shrink-0", activeChatId === chat.id ? "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" : "text-zinc-300 dark:text-zinc-600")}>{chat.time}</span>
                </button>
              ))}
            </div>
          </div>

          {/* History Chats */}
          <div>
            <div className="flex items-center gap-2 px-3 mb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">
              <History className="w-3 h-3" /> History
            </div>
            <div className="space-y-0.5">
              {historyChats.map(chat => (
                <button 
                  key={chat.id} 
                  onClick={() => setActiveChatId(chat.id)}
                  className={cn("w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg group transition-colors border", activeChatId === chat.id ? "bg-zinc-50 dark:bg-zinc-900 border-zinc-200/50 dark:border-zinc-700/50" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 border-transparent")}
                >
                  <div className="flex items-center gap-2 truncate">
                    <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", activeChatId === chat.id ? "bg-zinc-500 dark:bg-zinc-500" : "bg-zinc-100 dark:bg-zinc-800")} />
                    <span className={cn("truncate transition-colors", activeChatId === chat.id ? "text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 font-medium" : "group-hover:text-zinc-700 dark:hover:text-zinc-300")}>{chat.name}</span>
                  </div>
                  <span className={cn("text-xs shrink-0", activeChatId === chat.id ? "text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" : "text-zinc-300 dark:text-zinc-600")}>{chat.time}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </aside>

      {/* CENTER - Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 border-r border-zinc-100/50 dark:border-zinc-800/50 relative bg-white dark:bg-zinc-950">
        
        {/* Chat Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-100/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 font-medium text-xs">
              {currentChat ? currentChat.user.substring(0,2).toUpperCase() : "U"}
            </div>
            <h2 className="font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 flex items-center gap-2">
              {currentChat?.user || "Select a Chat"}
              <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 font-normal">{isQueued ? 'Waiting in queue' : 'Active now'}</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">
            <button className="p-2 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"><Phone className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </header>

        {/* Chat Content / Queued Preview */}
        {isQueued ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            <div className="bg-zinc-50/80 dark:bg-zinc-900/80 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-8 max-w-md w-full text-center shadow-lg dark:shadow-2xl">
              <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
                <Inbox className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-950 dark:text-white mb-2">{currentChat?.user}</h3>
              <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-sm mb-6 bg-white dark:bg-zinc-950 p-4 rounded-xl border border-zinc-100/50 dark:border-zinc-800/50">
                "{queuedChats.find(q => q.id === activeChatId)?.issue}"
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleAcceptQueued}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-zinc-950 dark:text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-emerald-900/20"
                >
                  Accept Chat
                </button>
                <button 
                  onClick={() => setShowTransferMenu(true)}
                  className="w-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 font-medium py-3 rounded-xl transition-colors"
                >
                  Transfer Chat
                </button>
              </div>

              {/* Transfer Menu inside Queue Preview */}
              <AnimatePresence>
                {showTransferMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur flex flex-col items-center justify-center rounded-2xl z-50 p-4"
                  >
                    {!transferTarget ? (
                      <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 w-full rounded-xl shadow-xl p-2 text-left">
                        <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase px-2 py-2">Transfer to Team</div>
                        <button onClick={() => setTransferTarget("Subscription Team")} className="w-full text-left px-3 py-2 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                          <Users className="w-4 h-4" /> Subscription Team
                        </button>
                        <button onClick={() => setTransferTarget("Technical Support")} className="w-full text-left px-3 py-2 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                          <Users className="w-4 h-4" /> Technical Support
                        </button>
                        <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase px-2 py-2 mt-2">Transfer to Agent</div>
                        <button onClick={() => setTransferTarget("Agent Pragna")} className="w-full text-left px-3 py-2 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                          <UserPlus className="w-4 h-4" /> Agent Pragna
                        </button>
                        <button onClick={() => setShowTransferMenu(false)} className="w-full mt-4 text-center px-3 py-2 text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300 rounded transition-colors">
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 w-full rounded-xl shadow-xl p-6 text-center">
                        <h4 className="text-lg font-semibold text-zinc-950 dark:text-white mb-2">Confirm Transfer</h4>
                        <p className="text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-6">Are you sure you want to transfer this chat to <strong>{transferTarget}</strong>?</p>
                        <div className="flex gap-3 justify-center">
                          <button onClick={() => setTransferTarget(null)} className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">No, Cancel</button>
                          <button onClick={handleTransferConfirm} className="px-4 py-2 rounded-lg bg-blue-600 text-zinc-950 dark:text-white hover:bg-blue-500 transition-colors">Yes, Transfer</button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide pb-32">
              <div className="flex items-center justify-center">
                <span className="px-3 py-1 rounded-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100/50 dark:border-zinc-800/50 text-xs font-medium text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                  Today
                </span>
              </div>

              {!currentChat ? (
                <div className="text-center text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 py-10">Select a conversation from the sidebar</div>
              ) : (
                currentChat.messages.map((msg) => (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cn("flex gap-4 max-w-3xl", msg.role === 'agent' ? "ml-auto flex-row-reverse" : "")}>
                    <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 shrink-0 flex items-center justify-center">
                      {msg.role === 'agent' ? <Headset className="w-4 h-4 text-emerald-400" /> : <User className="w-4 h-4 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />}
                    </div>
                    <div className={cn("space-y-1", msg.role === 'agent' ? "text-right" : "")}>
                      <div className={cn("flex items-center gap-2", msg.role === 'agent' ? "flex-row-reverse" : "")}>
                        <span className="text-sm font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{msg.role === 'agent' ? 'You' : currentChat.user}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{msg.time}</span>
                      </div>
                      <div className={cn("border rounded-2xl px-4 py-2.5 text-sm leading-relaxed text-left", msg.role === 'agent' ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-100 rounded-tr-sm" : "bg-zinc-50 dark:bg-zinc-900 border-zinc-100/50 dark:border-zinc-800/50 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 rounded-tl-sm")}>
                        {msg.content}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}

              {/* AI Bot Response */}
              {currentChat?.aiDraft && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-3xl">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 shrink-0 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                    <Bot className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="space-y-1 w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-indigo-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> AI Draft
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">Just now</span>
                    </div>
                    
                    <div className="relative group">
                      <div className="bg-indigo-950/20 border border-indigo-500/30 rounded-2xl rounded-tl-sm px-4 py-2.5 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 text-sm leading-relaxed">
                        {currentChat.aiDraft}
                      </div>
                      
                      <div className="absolute -bottom-4 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1 shadow-xl">
                        <button onClick={handleApproveDraft} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-zinc-950 dark:text-white text-xs font-medium transition-colors">
                          <Send className="w-3 h-3" /> Approve & Send
                        </button>
                        <button onClick={handleEditDraft} className="flex items-center gap-1.5 px-2.5 py-1 rounded hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 text-xs font-medium transition-colors">
                          <Edit3 className="w-3 h-3" /> Edit
                        </button>
                        <button onClick={handleRegenerateDraft} className="flex items-center gap-1.5 px-2.5 py-1 rounded hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 text-xs font-medium transition-colors">
                          <RefreshCw className="w-3 h-3" /> Regenerate
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Message Composer */}
            {!isHistory ? (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white dark:from-zinc-950 via-white dark:via-zinc-950 to-transparent pt-10">
              <div className="flex items-center justify-between mb-2 px-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">Reply via:</span>
                  <button className="text-xs px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-blue-600/20 hover:text-blue-400 border border-zinc-200/50 dark:border-zinc-700/50 transition-colors flex items-center gap-1.5">
                    <MessageSquareShare className="w-3 h-3" /> In-App Chat
                  </button>
                  <button className="text-xs px-2.5 py-1 rounded-md bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 transition-colors">
                    WhatsApp
                  </button>
                  <button className="text-xs px-2.5 py-1 rounded-md bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 transition-colors">
                    Email
                  </button>
                </div>
                
                <div className="relative">
                  <button 
                    onClick={handleEndChat}
                    className="text-xs px-3 py-1 rounded-md bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-400 border border-red-500/20 transition-colors font-medium flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3 h-3" /> End Chat
                  </button>
                  
                  {/* End Chat Confirm Popover */}
                  <AnimatePresence>
                    {showEndChatConfirm && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full right-0 mb-2 w-48 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg dark:shadow-2xl z-30 overflow-hidden"
                      >
                        <div className="p-4 text-center bg-zinc-50 dark:bg-zinc-900">
                          <h4 className="text-sm font-semibold text-zinc-950 dark:text-white mb-1">End Chat?</h4>
                          <p className="text-xs text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-4">Are you sure you want to end this chat?</p>
                          <div className="flex gap-2 justify-center">
                            <button onClick={() => setShowEndChatConfirm(false)} className="px-3 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">No</button>
                            <button onClick={confirmEndChat} className="px-3 py-1 rounded bg-red-600 text-xs text-zinc-950 dark:text-white hover:bg-red-500 transition-colors">Yes</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="relative">
                {/* Predictive Text Suggestions Dropdown */}
                <AnimatePresence>
                  {suggestions.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-full left-0 right-0 mb-2 bg-zinc-50/95 dark:bg-zinc-900/95 backdrop-blur border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg dark:shadow-2xl overflow-hidden z-20"
                    >
                      <div className="p-1.5 space-y-0.5">
                        {suggestions.map((suggestion, idx) => (
                          <div 
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className={`px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors flex items-center justify-between ${idx === activeSuggestionIndex ? 'bg-blue-600/20 text-blue-100' : 'text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800'}`}
                          >
                            {suggestion}
                            {idx === activeSuggestionIndex && (
                              <span className="text-[10px] font-medium text-blue-400 uppercase tracking-wider">Tab</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Transfer Menu Popover (Moved outside overflow-hidden) */}
                <AnimatePresence>
                  {showTransferMenu && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-full left-32 mb-2 w-56 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-lg dark:shadow-2xl z-30 overflow-hidden"
                    >
                      {!transferTarget ? (
                        <div className="p-2 space-y-1">
                          <div className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase px-2 py-1">Transfer to Team</div>
                          <button onClick={() => setTransferTarget("Subscription Team")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <Users className="w-3.5 h-3.5" /> Subscription Team
                          </button>
                          <div className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase px-2 py-1 mt-2">Transfer to Agent</div>
                          <button onClick={() => setTransferTarget("Agent Pragna")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <UserPlus className="w-3.5 h-3.5" /> Agent Pragna
                          </button>
                          <button onClick={() => setTransferTarget("Agent Smith")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <UserPlus className="w-3.5 h-3.5" /> Agent Smith
                          </button>
                          <button onClick={() => setTransferTarget("Agent John")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <UserPlus className="w-3.5 h-3.5" /> Agent John
                          </button>
                          <button onClick={() => setTransferTarget("Agent Sarah")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <UserPlus className="w-3.5 h-3.5" /> Agent Sarah
                          </button>
                          <button onClick={() => setTransferTarget("Agent Mike")} className="w-full text-left px-2 py-1.5 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white rounded transition-colors flex items-center gap-2">
                            <UserPlus className="w-3.5 h-3.5" /> Agent Mike
                          </button>
                        </div>
                      ) : (
                        <div className="p-4 text-center bg-zinc-50 dark:bg-zinc-900">
                          <h4 className="text-sm font-semibold text-zinc-950 dark:text-white mb-1">Confirm Transfer</h4>
                          <p className="text-xs text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-4">Transfer chat to {transferTarget}?</p>
                          <div className="flex gap-2 justify-center">
                            <button onClick={() => setTransferTarget(null)} className="px-3 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">No</button>
                            <button onClick={handleTransferConfirm} className="px-3 py-1 rounded bg-blue-600 text-xs text-zinc-950 dark:text-white hover:bg-blue-500 transition-colors">Yes</button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-700/50 rounded-2xl shadow-xl overflow-hidden focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
                  <textarea
                    ref={inputRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message, or press '/' for AI commands..."
                    className="w-full bg-transparent border-0 p-4 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-500 dark:placeholder:text-zinc-500 focus:ring-0 resize-none min-h-[60px] max-h-[200px]"
                    rows={1}
                  />
                  
                  <div className="flex items-center justify-between px-3 pb-3">
                    <div className="flex items-center gap-1 relative">
                      <button className="p-2 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 rounded-lg transition-colors"><Paperclip className="w-4 h-4" /></button>
                      <button className="p-2 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 rounded-lg transition-colors"><ImageIcon className="w-4 h-4" /></button>
                      <button className="p-2 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-100 dark:hover:text-zinc-800 dark:dark:hover:text-zinc-800 dark:dark:dark:hover:text-zinc-200 hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 rounded-lg transition-colors"><Smile className="w-4 h-4" /></button>
                      <div className="w-px h-4 bg-zinc-100 dark:bg-zinc-800 mx-1" />
                      <button onClick={handleAIAssist} className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded-md transition-colors">
                        <Zap className="w-3.5 h-3.5" /> AI Assist
                      </button>
                      <button onClick={handleCreateTicket} className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-md transition-colors">
                        <Ticket className="w-3.5 h-3.5" /> Create Ticket
                      </button>
                      
                      {/* Transfer Chat Button in Composer */}
                      <button 
                        onClick={() => setShowTransferMenu(!showTransferMenu)}
                        className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 rounded-md transition-colors"
                      >
                        <Users className="w-3.5 h-3.5" /> Transfer Chat
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-500 text-zinc-950 dark:text-white p-2 rounded-xl transition-colors shadow-lg shadow-blue-900/20">
                        <Send className="w-4 h-4 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-2 text-[10px] text-zinc-300 dark:text-zinc-600">
                Press <kbd className="font-sans px-1 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">⌘</kbd> + <kbd className="font-sans px-1 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">Enter</kbd> to send, or <kbd className="font-sans px-1 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">Tab</kbd> to autocomplete.
              </div>
            </div>
            ) : (
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-center bg-gradient-to-t from-white dark:from-zinc-950 via-white dark:via-zinc-950 to-transparent pt-10 pb-6 pointer-events-none">
                <span className="px-4 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 shadow-xl pointer-events-auto">
                  This chat has been closed and archived.
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {/* RIGHT - User Profile Panel (Docs & Tickets) */}
      <UserProfilePanel 
        user={currentChat?.user}
        email={currentChat?.email}
        plan={currentChat?.plan}
      />

      {/* Ticket Creation Modal */}
      <AnimatePresence>
        {showTicketModal && (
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
                    placeholder="Provide details about the customer's issue..."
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
                <button onClick={() => setShowTicketModal(false)} className="px-4 py-2 rounded-xl text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 transition-colors">Cancel</button>
                <button onClick={() => {
                  const newTicket = {
                    id: "TKT-" + Math.floor(Math.random() * 10000),
                    title: ticketForm.title,
                    description: ticketForm.description,
                    team: ticketForm.team,
                    priority: ticketForm.priority || "Medium",
                    user: currentChat?.user || "Unknown User",
                    email: currentChat?.email || "",
                    status: "Open",
                    date: new Date().toISOString()
                  };
                  
                  try {
                    const existingStr = localStorage.getItem("vpn_tickets");
                    const existing = existingStr ? JSON.parse(existingStr) : [];
                    localStorage.setItem("vpn_tickets", JSON.stringify([newTicket, ...existing]));
                  } catch (e) {
                    console.error("Failed to save ticket", e);
                  }

                  alert("Ticket raised successfully! It will appear in the Tickets page.");
                  setShowTicketModal(false);
                  setTicketForm({ title: "", description: "", team: "", priority: "" });
                }} className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 text-zinc-950 dark:text-white hover:bg-blue-500 transition-colors">Submit Ticket</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
