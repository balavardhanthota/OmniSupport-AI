"use client";

import { useState, useMemo } from "react";
import { Search, User, Clock, CheckCircle2, AlertCircle, Tag, Phone, Mail } from "lucide-react";
import MOCK_HISTORY from "@/lib/data/mock-history.json";

export default function LiveChatHistoryPage() {
  const [selectedUser, setSelectedUser] = useState("Raveendra");
  
  // Get unique users
  const uniqueUsers = useMemo(() => {
    const usersMap = new Map();
    MOCK_HISTORY.forEach(chat => {
      if (!usersMap.has(chat.userName)) {
        usersMap.set(chat.userName, { name: chat.userName, email: chat.userEmail });
      }
    });
    return Array.from(usersMap.values());
  }, []);

  // Get selected user's chats
  const userChats = useMemo(() => {
    return MOCK_HISTORY.filter(chat => chat.userName === selectedUser);
  }, [selectedUser]);

  return (
    <div className="flex h-full w-full bg-white dark:bg-zinc-950">
      
      {/* LEFT SIDEBAR - Users List */}
      <aside className="w-[320px] shrink-0 bg-white/50 dark:bg-zinc-950/50 border-r border-zinc-100/50 dark:border-zinc-800/50 flex flex-col h-full z-10">
        <div className="p-4 border-b border-zinc-100/50 dark:border-zinc-800/50">
          <h2 className="text-lg font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-4">Customer History</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" />
            <input 
              type="text"
              placeholder="customers..."
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {uniqueUsers.map(u => (
            <button 
              key={u.name}
              onClick={() => setSelectedUser(u.name)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left ${selectedUser === u.name ? 'bg-zinc-100 dark:bg-zinc-800' : 'hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50'}`}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 shrink-0 font-medium text-xs">
                {u.name.substring(0,2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className={`text-sm truncate ${selectedUser === u.name ? 'text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 font-medium' : 'text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300'}`}>{u.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 truncate">{u.email}</p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* RIGHT AREA - History Details */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-zinc-100 dark:from-zinc-800 to-zinc-200 dark:to-zinc-700 flex items-center justify-center border-2 border-zinc-50 dark:border-zinc-900 shadow-lg">
                <User className="w-8 h-8 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100">{selectedUser}</h1>
                <div className="flex items-center gap-4 mt-2 text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {userChats[0]?.userEmail}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> Not provided</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{userChats.length}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 uppercase tracking-wider font-semibold">Total Interactions</div>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-6">
            {userChats.map((chat, idx) => (
              <div key={chat.id} className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100/80 dark:border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-800 dark:hover:border-zinc-200 dark:dark:hover:border-zinc-200 dark:dark:dark:hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs font-mono">#{chat.id.split('_').pop()}</span>
                    <h3 className="font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{chat.issue}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {new Date(chat.date).toLocaleDateString()}</span>
                    {chat.transferredTo && (
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs font-medium">Transferred: {chat.transferredTo}</span>
                    )}
                  </div>
                </div>

                <div className="space-y-4 pl-4 border-l-2 border-zinc-100 dark:border-zinc-800">
                  {chat.messages.map((msg, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-700 border-2 border-zinc-50 dark:border-zinc-900" />
                      <div className="mb-1 flex items-center gap-2">
                        <span className={`text-xs font-semibold uppercase tracking-wider ${msg.role === 'user' ? 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400' : msg.role === 'agent' ? 'text-emerald-400' : 'text-indigo-400'}`}>
                          {msg.role === 'user' ? 'User' : msg.role === 'agent' ? msg.agentName || 'Agent' : 'AI Draft'}
                        </span>
                        <span className="text-[10px] text-zinc-300 dark:text-zinc-600">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                      <p className="text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg p-3 inline-block max-w-3xl">
                        {msg.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
