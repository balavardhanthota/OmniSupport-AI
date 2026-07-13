"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard,
  MessageSquare, 
  Ticket, 
  Users, 
  Settings, 
  Search, 
  Pin, 
  Star, 
  Clock, 
  Filter, 
  ShieldCheck,
  Menu,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: MessageSquare, label: "Live Chats", href: "/chat" },
  { icon: Clock, label: "Live Chat History", href: "/history/live-chat" },
  { icon: ShieldCheck, label: "AI-Agent History", href: "/history/ai-agent" },
  { icon: Ticket, label: "Tickets", href: "/tickets" },
  { icon: BookOpen, label: "Documentations", href: "/documentations" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

const PINNED_CHATS = [
  { id: "c1", name: "Raveendra Tsss", time: "12m", active: true },
  { id: "c2", name: "Premium Support - iOS", time: "1h", active: false },
];

const RECENT_CHATS = [
  { id: "c3", name: "Billing Inquiry", time: "2h" },
  { id: "c4", name: "Connection Drop (Windows)", time: "5h" },
  { id: "c5", name: "Refund Request", time: "1d" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.aside 
      initial={{ width: 280 }}
      animate={{ width: isExpanded ? 280 : 80 }}
      className="flex flex-col h-full bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-xl border-r border-zinc-100/50 dark:border-zinc-800/50 overflow-hidden relative z-20"
    >
      {/* Header / Logo */}
      <div className="h-16 flex items-center px-4 border-b border-zinc-100/50 dark:border-zinc-800/50 shrink-0 gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600/20 text-blue-500 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
          <ShieldCheck className="w-6 h-6" />
        </div>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="flex-1 min-w-0"
          >
            <h1 className="font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 truncate tracking-wide">Garuda VPN</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 truncate">Agent Dashboard</p>
          </motion.div>
        )}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors ml-auto"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide py-4 space-y-6">
        
        {/* Core Links */}
        <div className="px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                  isActive ? "bg-blue-600/10 text-blue-400" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-blue-500 rounded-r-full" 
                  />
                )}
                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-blue-500" : "text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 group-hover:text-zinc-900 dark:hover:text-zinc-100")} />
                {isExpanded && <span className="font-medium truncate">{item.label}</span>}
              </Link>
            );
          })}
        </div>

        {isExpanded && (
          <>
            {/* Search & Filters */}
            <div className="px-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" />
                <input 
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-white/50 dark:bg-zinc-950/50 border border-zinc-100/80 dark:border-zinc-800/80 rounded-lg pl-9 pr-8 py-2 text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* User Profile / Status */}
      <div className="p-4 border-t border-zinc-100/50 dark:border-zinc-800/50 bg-zinc-50/80 dark:bg-zinc-900/80">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-sm font-medium text-zinc-950 dark:text-white shadow-lg">
              AG
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-zinc-50 dark:border-zinc-900 rounded-full" />
          </div>
          {isExpanded && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 truncate">Agent Smith</p>
              <p className="text-xs text-emerald-400 truncate">Online & Ready</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
