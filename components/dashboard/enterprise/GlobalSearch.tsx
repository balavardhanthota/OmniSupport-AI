"use client";
import { useState, useEffect } from "react";
import { Search, User, Ticket, FileText, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function GlobalSearch({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [query, setQuery] = useState("");

  const results = query ? [
    { type: "Agent", title: "Sarah Jenkins", subtitle: "Billing Support", icon: User },
    { type: "Ticket", title: "#T-5092", subtitle: "Refund Request", icon: Ticket },
    { type: "Customer", title: "Acme Corp", subtitle: "Premium Plan", icon: User },
    { type: "Article", title: "VPN Routing Protocols", subtitle: "Knowledge Base", icon: FileText }
  ] : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center px-4 py-4 border-b border-zinc-800">
              <Search className="w-5 h-5 text-zinc-500 mr-3" />
              <input 
                autoFocus
                type="text" 
                placeholder="Search agents, customers, tickets..." 
                className="flex-1 bg-transparent border-none text-white focus:outline-none focus:ring-0 text-lg placeholder:text-zinc-600"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button onClick={onClose} className="p-1 text-zinc-500 hover:text-white rounded-md transition-colors bg-zinc-900">
                <span className="text-[10px] font-medium px-1">ESC</span>
              </button>
            </div>
            
            {query && (
              <div className="max-h-96 overflow-y-auto p-2">
                <div className="text-xs font-semibold text-zinc-500 uppercase px-3 py-2">Results</div>
                {results.map((r, i) => (
                  <div key={i} className="flex items-center gap-3 px-3 py-3 hover:bg-blue-600/10 rounded-xl cursor-pointer group">
                    <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg group-hover:bg-blue-600/20 group-hover:border-blue-500/30">
                      <r.icon className="w-4 h-4 text-zinc-400 group-hover:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-200 group-hover:text-white">{r.title}</p>
                      <p className="text-xs text-zinc-500 flex items-center gap-2">
                        <span className="text-[10px] uppercase bg-zinc-800 px-1.5 rounded-sm">{r.type}</span> {r.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!query && (
              <div className="p-8 text-center text-zinc-600 flex flex-col items-center">
                <Search className="w-10 h-10 mb-3 opacity-20" />
                <p>Start typing to search globally across the enterprise...</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
