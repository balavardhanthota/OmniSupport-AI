"use client";
import { X, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuthStore } from "@/store/authStore";
import { MOCK_NOTIFICATIONS } from "@/lib/data/mock-enterprise";

export function NotificationPanel({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const user = useAuthStore((state) => state.user);

  const agentNotifications = Array.from({ length: 25 }).map((_, i) => ({
    id: `agt-${i}`,
    title: i % 3 === 0 ? "Chat Approved" : i % 3 === 1 ? "Rating Received" : "Target Not Reached",
    desc: i % 3 === 0 ? "Your recent chat was approved by QA." : i % 3 === 1 ? "User gave you a 5-star rating." : "You missed today's resolution target.",
    time: `${i + 1}h ago`,
    unread: i < 5,
    type: 'info'
  }));

  const notifications = user?.role === 'SUPERADMIN' ? MOCK_NOTIFICATIONS : agentNotifications;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 z-50 shadow-2xl flex flex-col"
          >
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-500" />
                <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">Notifications</h2>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {notifications.map((n: any) => (
                <div key={n.id} className={`p-3 rounded-lg border ${
                  n.unread ? (
                    n.type === 'error' || n.type === 'warning' ? 'bg-red-500/10 border-red-500/30' : 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800'
                  ) : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-100 dark:border-zinc-800'
                }`}>
                  <h4 className={`text-sm font-medium ${
                    n.unread ? (
                      n.type === 'error' || n.type === 'warning' ? 'text-red-400' : 'text-blue-700 dark:text-blue-400'
                    ) : 'text-zinc-900 dark:text-zinc-100'
                  }`}>{n.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1">{n.desc || n.message}</p>
                  <p className="text-[10px] text-zinc-400 mt-2">{n.time}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
