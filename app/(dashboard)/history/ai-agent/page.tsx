"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Bot, User, AlertTriangle, CheckCircle2, ThumbsDown, ArrowRight } from "lucide-react";
import MOCK_HISTORY from "@/lib/data/mock-history.json";

export default function AIAgentHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [localHistory, setLocalHistory] = useState<unknown[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("ai_training_history");
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocalHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Extract all flagged interactions
  const flaggedInteractions = useMemo(() => {
    const interactions = [...localHistory];
    
    MOCK_HISTORY.forEach(chat => {
      const aiDraft = chat.messages.find(m => m.role === 'ai_draft' && m.flagged);
      const agentCorrection = chat.messages.find(m => m.role === 'agent');
      const userMessage = chat.messages.find(m => m.role === 'user');

      if (aiDraft && agentCorrection && userMessage) {
        interactions.push({
          id: chat.id,
          date: chat.date,
          user: chat.userName,
          issue: chat.issue,
          userMessage: userMessage.content,
          aiDraft: aiDraft.content,
          agentCorrection: agentCorrection.content,
          agentName: agentCorrection.agentName
        });
      }
    });
    
    return interactions.filter(i => 
      i.userMessage?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      i.user?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, localHistory]);

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-zinc-950 overflow-hidden">
      
      {/* Header */}
      <header className="h-20 shrink-0 border-b border-zinc-100/50 dark:border-zinc-800/50 flex items-center justify-between px-8 bg-zinc-50/30 dark:bg-zinc-900/30">
        <div>
          <h1 className="text-xl font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 flex items-center gap-3">
            <Bot className="w-6 h-6 text-indigo-400" />
            AI Training & Human-in-the-Loop Audit
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 mt-1">Review flagged AI responses and agent corrections to improve model accuracy.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" />
            <input 
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="transcripts..."
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            />
          </div>
          <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg flex flex-col items-center justify-center min-w-[100px]">
            <span className="text-lg font-bold text-indigo-400 leading-none">{flaggedInteractions.length}</span>
            <span className="text-[10px] uppercase font-semibold text-indigo-400/70 tracking-wider mt-1">Flagged</span>
          </div>
        </div>
      </header>

      {/* Audit List */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {flaggedInteractions.map(interaction => (
            <div key={interaction.id} className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl overflow-hidden">
              
              {/* Context Header */}
              <div className="bg-zinc-50 dark:bg-zinc-900 p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 rounded bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs font-mono">#{interaction.id.split('_').pop()}</span>
                  <div className="flex items-center gap-1.5 text-sm text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">
                    <User className="w-4 h-4" /> <span className="font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">{interaction.user}</span>
                  </div>
                  <span className="text-zinc-300 dark:text-zinc-600 text-sm mx-1">•</span>
                  <span className="text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 truncate max-w-md">&quot;{interaction.issue}&quot;</span>
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">{new Date(interaction.date).toLocaleString()}</div>
              </div>

              {/* Comparison Split */}
              <div className="grid grid-cols-2 divide-x divide-zinc-800">
                
                {/* AI Draft */}
                <div className="p-6 bg-red-950/10">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wider">AI Draft (Flagged)</h3>
                  </div>
                  <p className="text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 leading-relaxed bg-red-500/5 border border-red-500/10 rounded-xl p-4">
                    {interaction.aiDraft}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
                      <ThumbsDown className="w-3 h-3" /> Hallucination / Poor Tone
                    </span>
                  </div>
                </div>

                {/* Agent Correction */}
                <div className="p-6 bg-emerald-950/10 relative">
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border-2 border-zinc-50 dark:border-zinc-900 shadow-sm z-10">
                    <ArrowRight className="w-3 h-3 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400" />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Agent Correction</h3>
                    </div>
                    <span className="text-xs text-emerald-500/70 font-medium">By {interaction.agentName}</span>
                  </div>
                  <p className="text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300 leading-relaxed bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4">
                    {interaction.agentCorrection}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <button className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-zinc-950 dark:text-white text-xs font-medium transition-colors">
                      Add to Training Data
                    </button>
                    <button className="px-3 py-1.5 rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-100 dark:dark:hover:bg-zinc-100 dark:dark:dark:hover:bg-zinc-800 text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs transition-colors">
                      Dismiss
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}

          {flaggedInteractions.length === 0 && (
            <div className="text-center py-20">
              <Bot className="w-12 h-12 text-zinc-200 dark:text-zinc-700 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">No flagged interactions found.</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 mt-2">Try adjusting your search criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
