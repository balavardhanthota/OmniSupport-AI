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
  BookOpen,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NotificationPanel } from "./NotificationPanel";
import { createPortal } from "react-dom";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: MessageSquare, label: "Live Chats", href: "/chat" },
  { icon: Clock, label: "Live Chat History", href: "/history/live-chat" },
  { icon: ShieldCheck, label: "AI-Agent History", href: "/history/ai-agent" },
  { icon: Ticket, label: "Tickets", href: "/tickets" },
  { icon: BookOpen, label: "Documentations", href: "/documentations" },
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
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <motion.aside 
      initial={{ width: 280 }}
      animate={{ width: isExpanded ? 280 : 80 }}
      className="flex flex-col h-full bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-xl border-r border-zinc-100/50 dark:border-zinc-800/50 overflow-hidden relative z-20"
    >
      {/* Header / Logo */}
      <div className="h-16 flex items-center px-4 border-b border-zinc-100/50 dark:border-zinc-800/50 shrink-0 gap-3 relative">
        {isExpanded ? (
          <>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600/20 text-blue-500 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="flex-1 min-w-0"
            >
              <h1 className="font-semibold text-zinc-950 dark:text-white truncate tracking-wide">Garuda VPN</h1>
              <p className="text-xs text-zinc-500 truncate">Agent Dashboard</p>
            </motion.div>
            <div className="ml-auto flex items-center gap-1">
              <button 
                onClick={() => setIsNotificationsOpen(true)}
                className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-lg transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-zinc-950"></span>
              </button>
              <button 
                onClick={() => setIsExpanded(false)}
                className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center -ml-1">
            <button 
              onClick={() => setIsExpanded(true)}
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        )}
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
          <div className="px-4 pb-2" />
        )}
      </div>

      {/* User Profile */}
      <div className="shrink-0 p-4 border-t border-zinc-100/50 dark:border-zinc-800/50">
        <Link 
          href="/settings"
          className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 transition-colors group"
        >
          <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0 border border-blue-200 dark:border-blue-800/50">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">AT</span>
          </div>
          {isExpanded && (
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">Agent Thota</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">Senior Support</p>
            </div>
          )}
        </Link>
      </div>
      
      {typeof document !== 'undefined' && createPortal(
        <NotificationPanel isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />,
        document.body
      )}
    </motion.aside>
  );
}
