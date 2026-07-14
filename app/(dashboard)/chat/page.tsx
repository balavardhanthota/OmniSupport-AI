"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, Paperclip, Smile, Image as ImageIcon,
  MoreVertical, Bot, User, Zap, RefreshCw, Edit3,
  MessageSquareShare, Ticket, Phone, MessageCircle,
  ExternalLink, Search, Clock, Shield, CheckCircle2,
  Users, UserPlus, Headset, Inbox, History, Smartphone,
  Mail, Hash, Send as Telegram, Loader2, Lock
} from "lucide-react";
import { UserProfilePanel } from "@/components/user/UserProfilePanel";
import { CHAT_SUGGESTIONS } from "@/lib/constants/chat-suggestions";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

const INITIAL_QUEUED_CHATS = [
  { id: "q1", name: "Suresh Kumar", time: "1m", issue: "Unable to connect from Dubai", email: "suresh@example.com", plan: "Premium Plan" },
  { id: "q2", name: "Priya Singh", time: "4m", issue: "Billing double charged", email: "priya@example.com", plan: "Standard Plan" },
];

const INITIAL_BOT_CHATS = [
  { id: "b1", name: "David Chen", time: "Just now", issue: "Refund for duplicate charge", email: "david@example.com", plan: "Standard Plan" },
  { id: "b2", name: "Sarah Jenkins", time: "2m", issue: "Cannot connect to Netflix", email: "sarah@example.com", plan: "Premium Plan" },
  { id: "b3", name: "Michael T", time: "5m", issue: "App keeps crashing", email: "michael@example.com", plan: "Free Plan" },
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

const MOCK_CHATS_DATA: Record<string, { user: string, email: string, plan: string, messages: {id: string|number, role: string, content: string, time: string}[], aiDraft?: string }> = {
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
  "b1": {
    user: "David Chen",
    email: "david@example.com",
    plan: "Standard Plan",
    messages: [
      { id: 1, role: "user", content: "Hi, I checked my bank statement and I was charged twice this month.", time: "10:14 AM" },
      { id: 2, role: "bot", content: "Hello David. Let me check your billing history.", time: "10:15 AM" },
      { id: 3, role: "user", content: "I just got charged twice for my subscription this month. Can I get a refund?", time: "Just now" }
    ]
  },
  "b2": {
    user: "Sarah Jenkins",
    email: "sarah@example.com",
    plan: "Premium Plan",
    messages: [
      { id: 1, role: "user", content: "Hi, I can't access UK Netflix.", time: "11:20 AM" },
      { id: 2, role: "bot", content: "Are you connected to the UK London server?", time: "11:21 AM" },
      { id: 3, role: "user", content: "Yes, but Netflix is blocking my connection when I use the UK server.", time: "2m ago" }
    ]
  },
  "b3": {
    user: "Michael T",
    email: "michael@example.com",
    plan: "Free Plan",
    messages: [
      { id: 1, role: "user", content: "My app crashes on my iPhone.", time: "09:00 AM" },
      { id: 2, role: "bot", content: "I can help with that. Are you on the latest iOS version?", time: "09:02 AM" },
      { id: 3, role: "user", content: "The iOS app keeps crashing when I open it.", time: "5m ago" }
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

export default function ChatPage() {
  const [activeChatId, setActiveChatId] = useState<string | null>("c1");
  const [chatState, setChatState] = useState(MOCK_CHATS_DATA);
  const [activeChats, setActiveChats] = useState(INITIAL_ACTIVE_CHATS);
  const [queuedChats, setQueuedChats] = useState(INITIAL_QUEUED_CHATS);
  const [botChats, setBotChats] = useState(INITIAL_BOT_CHATS);
  const [historyChats, setHistoryChats] = useState(HISTORY_CHATS);
  
  const user = useAuthStore((state) => state.user);
  const canWrite = user?.role === 'SUPERADMIN' || user?.permissions?.['Live Chats'] === 'write';
  
  const [showEndChatConfirm, setShowEndChatConfirm] = useState(false);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [editingBotMessageId, setEditingBotMessageId] = useState<number | null>(null);

  const [replyMethod, setReplyMethod] = useState<'in_app' | 'whatsapp' | 'email' | 'telegram' | 'slack'>('in_app');
  const [whatsAppConnectionState, setWhatsAppConnectionState] = useState<'idle' | 'connecting' | 'connected'>('idle');
  
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const handleReplyMethodChange = (method: 'in_app' | 'whatsapp' | 'email' | 'telegram' | 'slack') => {
    setReplyMethod(method);
    if (method === 'whatsapp' && whatsAppConnectionState === 'idle') {
      setWhatsAppConnectionState('connecting');
      setTimeout(() => setWhatsAppConnectionState('connected'), 2000);
    }
  };

  const [secondaryChatTicket, setSecondaryChatTicket] = useState<TicketType | null>(null);
  const [secondaryMessage, setSecondaryMessage] = useState("");
  const [secondaryMessages, setSecondaryMessages] = useState<{id: number, role: string, content: string, time: string}[]>([]);

  // Auto-respond for bot chats to simulate ongoing conversation
  useEffect(() => {
    if (activeChatId?.startsWith('b')) {
      const chat = chatState[activeChatId];
      if (chat && chat.messages.length === 3) {
        setTimeout(() => setIsBotTyping(true), 0);
        const timer = setTimeout(() => {
          setIsBotTyping(false);
          const newMsg = activeChatId === 'b1' ? "I'm sorry to hear that you were charged twice, David. I can process a refund for the duplicate charge right away." :
                         activeChatId === 'b2' ? "Hello Sarah. Netflix actively blocks known VPN IP addresses. Please try connecting to Server #4." :
                         "Hi Michael, please delete the app and reinstall it.";
          
          setChatState(prev => ({
            ...prev,
            [activeChatId]: {
              ...prev[activeChatId],
              messages: [...prev[activeChatId].messages, { id: 4, role: 'bot', content: newMsg, time: "Just now" }]
            }
          }));
        }, 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [activeChatId, chatState]);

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
      setTimeout(() => {
        setSuggestions(filtered.slice(0, 5));
        setActiveSuggestionIndex(0);
      }, 0);
    } else {
      setTimeout(() => setSuggestions([]), 0);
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

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion + " ");
    setSuggestions([]);
    inputRef.current?.focus();
  };

  const handleSendMessage = () => {
    if (!message.trim() || !activeChatId || isQueued) return;
    
    // Check if we have a pending AI training correction to update
    try {
      const existingStr = localStorage.getItem("ai_training_history");
      if (existingStr) {
        const existing = JSON.parse(existingStr);
        const pendingIndex = existing.findIndex((item: {agentCorrection: string, user: string}) => 
          item.agentCorrection === "Pending correction by agent..." && 
          item.user === currentChat?.user
        );
        
        if (pendingIndex !== -1) {
          existing[pendingIndex].agentCorrection = message.trim();
          localStorage.setItem("ai_training_history", JSON.stringify(existing));
        }
      }
    } catch (e) {
      console.error(e);
    }

    setChatState(prev => {
      const updated = { ...prev };
      if (!updated[activeChatId]) return updated;
      
      if (editingBotMessageId) {
        // Flag the interaction for AI Training
        try {
          const originalMsg = updated[activeChatId].messages.find(m => m.id === editingBotMessageId);
          if (originalMsg) {
            const existingStr = localStorage.getItem("ai_training_history");
            const existing = existingStr ? JSON.parse(existingStr) : [];
            existing.unshift({
              id: Date.now().toString(),
              user: currentChat?.user || "Unknown",
              issue: originalMsg.content,
              aiDraft: originalMsg.content,
              agentCorrection: message.trim(),
              date: new Date().toISOString().split('T')[0],
              status: "pending_review"
            });
            localStorage.setItem("ai_training_history", JSON.stringify(existing));
          }
        } catch (e) {
          console.error(e);
        }

        // Update the message in chat
        updated[activeChatId].messages = updated[activeChatId].messages.map(m => 
          m.id === editingBotMessageId ? { ...m, role: "agent", content: message.trim() } : m
        );
      } else {
        // Normal send
        updated[activeChatId].messages.push({
          id: Date.now(), // using Date.now() for simpler ids here
          role: "agent",
          content: message.trim(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      }
      return updated;
    });
    
    // Move bot chat to active chats if it's currently a bot chat
    const isBot = botChats.some(b => b.id === activeChatId);
    if (isBot) {
      const chatToMove = botChats.find(b => b.id === activeChatId);
      if (chatToMove) {
        setBotChats(prev => prev.filter(b => b.id !== activeChatId));
        setActiveChats(prev => [{ id: chatToMove.id, name: chatToMove.name, time: "Just now" }, ...prev]);
      }
    }

    setMessage("");
    setEditingBotMessageId(null);
  };

  const handleAIAssist = () => {
    if (!activeChatId || isQueued) return;
    if (currentChat?.aiDraft) {
      setMessage(currentChat.aiDraft);
    } else {
      setMessage("Based on your issue, I'd recommend checking the WireGuard settings in your app...");
    }
  };

  const handleFileUpload = () => {
    setMessage(m => m + "[File Attached: error_log.txt] ");
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage(m => m + emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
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
          {/* Bot Chats */}
          {botChats.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-3 mb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">
                <Bot className="w-3 h-3 text-purple-400" /> Live Chat Bot ({botChats.length})
              </div>
              <div className="space-y-0.5">
                {botChats.map(chat => (
                  <button 
                    key={chat.id} 
                    onClick={() => setActiveChatId(chat.id)}
                    className={cn("w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg group transition-colors border", activeChatId === chat.id ? "bg-purple-500/10 border-purple-500/20 text-purple-100" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 border-transparent")}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", activeChatId === chat.id ? "bg-purple-500" : "bg-purple-500/50")} />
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
                  <div className="flex items-center gap-2 shrink-0">
                    {chatState[chat.id]?.aiDraft && (
                      <div className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500/10" title="AI Draft Available">
                        <Zap className="w-3 h-3 text-indigo-400" />
                      </div>
                    )}
                    <span className={cn("text-xs shrink-0", activeChatId === chat.id ? "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" : "text-zinc-300 dark:text-zinc-600")}>{chat.time}</span>
                  </div>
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

      {/* CENTER & SECONDARY - Dynamic Chat Area */}
      <div className="flex-1 flex min-w-0 bg-white dark:bg-zinc-950">
        
        {/* Main Chat Area */}
        <div className={cn("flex flex-col min-w-0 border-r border-zinc-100/50 dark:border-zinc-800/50 relative transition-all duration-300", secondaryChatTicket ? "w-1/2" : "flex-1")}>
        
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
                &quot;{queuedChats.find(q => q.id === activeChatId)?.issue}&quot;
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
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide pb-40">
                {replyMethod === 'whatsapp' ? (
                  whatsAppConnectionState === 'connecting' ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-4 pt-20">
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <div className="absolute inset-0 border-4 border-zinc-100 dark:border-zinc-800 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-[#25D366] rounded-full border-t-transparent animate-spin"></div>
                        <Smartphone className="w-6 h-6 text-[#25D366]" />
                      </div>
                      <h3 className="text-lg font-medium text-zinc-900 dark:text-white">Connecting to WhatsApp</h3>
                      <p className="text-sm text-zinc-500 text-center max-w-sm">Securely establishing end-to-end encrypted connection with WhatsApp Business API...</p>
                    </div>
                  ) : whatsAppConnectionState === 'connected' ? (
                    <div className="flex flex-col bg-[#efeae2] dark:bg-[#0b141a] rounded-xl overflow-hidden shadow-inner h-[500px] max-h-full border border-zinc-200 dark:border-zinc-800 relative">
                      {/* WhatsApp Header */}
                      <div className="h-16 bg-[#f0f2f5] dark:bg-[#202c33] flex items-center justify-between px-4 shrink-0">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-zinc-300 dark:bg-zinc-700 flex items-center justify-center overflow-hidden">
                            <User className="w-6 h-6 text-zinc-500 dark:text-zinc-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-[#111b21] dark:text-[#e9edef]">{currentChat.user}</h3>
                            <p className="text-xs text-[#667781] dark:text-[#8696a0]">online</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-[#54656f] dark:text-[#aebac1]">
                          <Search className="w-5 h-5 cursor-pointer" />
                          <MoreVertical className="w-5 h-5 cursor-pointer" />
                        </div>
                      </div>
                      {/* WhatsApp Messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[url('https://static.whatsapp.net/rsrc.php/v3/yl/r/r-3L02r-1Wc.png')] opacity-95">
                        <div className="flex justify-center mb-4">
                          <span className="px-3 py-1 bg-[#ffeecd] dark:bg-[#182229] text-[#54656f] dark:text-[#8696a0] text-xs rounded-lg shadow-sm">
                            <Lock className="w-3 h-3 inline mr-1" /> Messages are end-to-end encrypted.
                          </span>
                        </div>
                        {currentChat.messages.map((msg) => (
                          <div key={msg.id} className={cn("flex", msg.role === 'agent' ? "justify-end" : "justify-start")}>
                            <div className={cn("max-w-[75%] rounded-lg px-3 py-1.5 shadow-sm relative", 
                              msg.role === 'agent' 
                                ? "bg-[#d9fdd3] dark:bg-[#005c4b] text-[#111b21] dark:text-[#e9edef] rounded-tr-none" 
                                : "bg-white dark:bg-[#202c33] text-[#111b21] dark:text-[#e9edef] rounded-tl-none"
                            )}>
                              <p className="text-sm pb-2">{msg.content}</p>
                              <span className="text-[10px] text-black/40 dark:text-white/40 float-right absolute bottom-1 right-2">{msg.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null
                ) : (
                  <>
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
                          <div className={cn("w-8 h-8 rounded-full shrink-0 flex items-center justify-center", 
                            msg.role === 'bot' ? "bg-indigo-500/10 border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.2)]" : "bg-zinc-100 dark:bg-zinc-800"
                          )}>
                            {msg.role === 'agent' ? <Headset className="w-4 h-4 text-emerald-400" /> : 
                            msg.role === 'bot' ? <Bot className="w-4 h-4 text-indigo-400" /> : 
                            <User className="w-4 h-4 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />}
                          </div>
                          <div className={cn("space-y-1 relative group w-full", msg.role === 'agent' ? "text-right" : "")}>
                            <div className={cn("flex items-center gap-2", msg.role === 'agent' ? "flex-row-reverse" : "")}>
                              <span className={cn("text-sm font-medium", 
                                msg.role === 'bot' ? "text-indigo-400 flex items-center gap-1.5" : "text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200"
                              )}>
                                {msg.role === 'agent' ? 'You' : msg.role === 'bot' ? <><Zap className="w-3.5 h-3.5" /> AI Chatbot</> : currentChat.user}
                              </span>
                              <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{msg.time}</span>
                            </div>
                            <div className="relative">
                              <div className={cn("border rounded-2xl px-4 py-2.5 text-sm leading-relaxed text-left", 
                                msg.role === 'agent' ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-100 rounded-tr-sm" : 
                                msg.role === 'bot' ? "bg-indigo-950/20 border-indigo-500/30 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 rounded-tl-sm inline-block" :
                                "bg-zinc-50 dark:bg-zinc-900 border-zinc-100/50 dark:border-zinc-800/50 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 rounded-tl-sm inline-block"
                              )}>
                                {msg.content}
                              </div>
                              {msg.role === 'bot' && (
                                <div className="absolute -bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1 shadow-xl z-10">
                                  <button onClick={() => { setEditingBotMessageId(msg.id); setMessage(msg.content); }} className="flex items-center gap-1.5 px-2.5 py-1 rounded hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 text-xs font-medium transition-colors">
                                    <Edit3 className="w-3 h-3" /> Edit & Report
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </>
                )}

              {/* AI Bot Response / Typing */}
              {isBotTyping ? (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 max-w-3xl">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 shrink-0 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                    <Bot className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="space-y-1 w-full">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-indigo-400 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> AI Chatbot
                      </span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">Typing...</span>
                    </div>
                    <div className="bg-indigo-950/20 border border-indigo-500/30 rounded-2xl rounded-tl-sm px-4 py-2.5 w-16 h-10 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </div>

            {/* Message Composer */}
            {!isHistory ? (
              !canWrite ? (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white dark:from-zinc-950 via-white dark:via-zinc-950 to-transparent pt-10">
                  <div className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-center">
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 flex items-center justify-center gap-2">
                      <Shield className="w-4 h-4" /> You have read-only access to this conversation.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white dark:from-zinc-950 via-white dark:via-zinc-950 to-transparent pt-10">
              <div className="flex items-center justify-between mb-2 px-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider">Reply via:</span>
                  <button 
                    onClick={() => handleReplyMethodChange('in_app')}
                    className={cn("text-xs px-2.5 py-1 rounded-md border transition-colors flex items-center gap-1.5", replyMethod === 'in_app' ? "bg-blue-600/20 text-blue-400 border-blue-500/30" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/50 dark:border-zinc-700/50 hover:bg-zinc-200 dark:hover:bg-zinc-700")}
                  >
                    <MessageSquareShare className="w-3 h-3" /> In-App Chat
                  </button>
                  <button 
                    onClick={() => handleReplyMethodChange('whatsapp')}
                    className={cn("text-xs px-2.5 py-1 rounded-md border transition-colors flex items-center gap-1.5", replyMethod === 'whatsapp' ? "bg-[#25D366]/20 text-[#25D366] border-[#25D366]/30" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/50 dark:border-zinc-700/50 hover:bg-zinc-200 dark:hover:bg-zinc-700")}
                  >
                    <Smartphone className="w-3 h-3 text-[#25D366]" /> WhatsApp
                  </button>
                  <button 
                    onClick={() => handleReplyMethodChange('email')}
                    className={cn("text-xs px-2.5 py-1 rounded-md border transition-colors flex items-center gap-1.5", replyMethod === 'email' ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/50 dark:border-zinc-700/50 hover:bg-zinc-200 dark:hover:bg-zinc-700")}
                  >
                    <Mail className="w-3 h-3 text-red-500" /> Email
                  </button>
                  <button 
                    onClick={() => handleReplyMethodChange('telegram')}
                    className={cn("text-xs px-2.5 py-1 rounded-md border transition-colors flex items-center gap-1.5", replyMethod === 'telegram' ? "bg-[#0088cc]/20 text-[#0088cc] border-[#0088cc]/30" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/50 dark:border-zinc-700/50 hover:bg-zinc-200 dark:hover:bg-zinc-700")}
                  >
                    <MessageCircle className="w-3 h-3 text-[#0088cc]" /> Telegram
                  </button>
                  <button 
                    onClick={() => handleReplyMethodChange('slack')}
                    className={cn("text-xs px-2.5 py-1 rounded-md border transition-colors flex items-center gap-1.5", replyMethod === 'slack' ? "bg-[#4A154B]/20 text-purple-400 border-purple-500/30" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200/50 dark:border-zinc-700/50 hover:bg-zinc-200 dark:hover:bg-zinc-700")}
                  >
                    <Hash className="w-3 h-3 text-[#E01E5A]" /> Slack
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
                      <button onClick={handleFileUpload} className="p-2 text-zinc-300 dark:text-zinc-600 hover:text-zinc-100 dark:hover:text-zinc-200 hover:bg-zinc-900 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Attach File"><Paperclip className="w-4 h-4" /></button>
                      <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className={cn("p-2 rounded-lg transition-colors", showEmojiPicker ? "bg-zinc-800 text-amber-400" : "text-zinc-300 dark:text-zinc-600 hover:text-zinc-100 dark:hover:text-zinc-200 hover:bg-zinc-900 dark:hover:bg-zinc-800")} title="Insert Emoji"><Smile className="w-4 h-4" /></button>
                      
                      <AnimatePresence>
                        {showEmojiPicker && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl flex gap-2 z-50"
                          >
                            {['😀','👍','🙏','✅','🚀'].map(emoji => (
                              <button key={emoji} onClick={() => handleEmojiSelect(emoji)} className="w-8 h-8 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-lg transition-colors">
                                {emoji}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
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
              )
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

        {/* SECONDARY TICKET CHAT */}
        {secondaryChatTicket && (
          <div className="w-1/2 flex flex-col min-w-0 bg-zinc-50 dark:bg-zinc-950 relative border-l border-zinc-100/50 dark:border-zinc-800/50">
            <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-100/50 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex flex-col">
                <h2 className="font-medium text-zinc-950 dark:text-white flex items-center gap-2">
                  Ticket {secondaryChatTicket.id}
                </h2>
                <p className="text-xs text-zinc-500 truncate">{secondaryChatTicket.title}</p>
              </div>
              <button 
                onClick={() => setSecondaryChatTicket(null)}
                className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-zinc-500 text-lg leading-none"
              >
                ×
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Ticket Context Message */}
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                  <Ticket className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-zinc-500 dark:text-zinc-500 ml-1">System • {new Date(secondaryChatTicket.date).toLocaleString()}</span>
                  <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 dark:text-zinc-200 shadow-sm">
                    <p className="font-semibold mb-1">Ticket Created: {secondaryChatTicket.title}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs">{secondaryChatTicket.description || "No description provided."}</p>
                  </div>
                </div>
              </div>

              {/* Secondary Messages */}
              {secondaryMessages.map(msg => (
                <div key={msg.id} className={cn("flex gap-4 max-w-[85%]", msg.role === 'bot' ? "ml-auto flex-row-reverse" : "")}>
                  {msg.role === 'bot' ? null : (
                    <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 text-xs font-medium">
                      {secondaryChatTicket.user.substring(0,2).toUpperCase()}
                    </div>
                  )}
                  <div className={cn("flex flex-col gap-1", msg.role === 'bot' ? "items-end" : "items-start")}>
                    <span className="text-xs text-zinc-500 dark:text-zinc-500 mx-1">{msg.time}</span>
                    <div className={cn(
                      "p-3 rounded-2xl text-sm shadow-sm",
                      msg.role === 'bot' 
                        ? "bg-blue-600 text-white rounded-tr-sm" 
                        : "bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-sm"
                    )}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-t border-zinc-100/50 dark:border-zinc-800/50">
              <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2 focus-within:border-blue-500/50 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all shadow-sm">
                <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <input 
                  type="text"
                  placeholder={`Message ${secondaryChatTicket.user}...`}
                  value={secondaryMessage}
                  onChange={(e) => setSecondaryMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && secondaryMessage.trim()) {
                      setSecondaryMessages(prev => [...prev, {
                        id: Date.now(),
                        role: 'bot',
                        content: secondaryMessage,
                        time: "Just now"
                      }]);
                      setSecondaryMessage("");
                    }
                  }}
                  className="flex-1 bg-transparent border-none focus:outline-none text-sm text-zinc-900 dark:text-white px-2 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                />
                <button 
                  onClick={() => {
                    if (secondaryMessage.trim()) {
                      setSecondaryMessages(prev => [...prev, {
                        id: Date.now(),
                        role: 'bot',
                        content: secondaryMessage,
                        time: "Just now"
                      }]);
                      setSecondaryMessage("");
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-xl transition-colors shadow-lg shadow-blue-900/20"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* RIGHT - User Profile Panel (Docs & Tickets) */}
      {!secondaryChatTicket && (
        <UserProfilePanel 
          user={currentChat?.user}
          email={currentChat?.email}
          plan={currentChat?.plan}
          onStartTicketChat={(ticket) => setSecondaryChatTicket(ticket)}
        />
      )}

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
