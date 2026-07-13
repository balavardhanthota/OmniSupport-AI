"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, Shield, Users, BarChart3, HelpCircle, 
  Server, Search, ChevronDown, ChevronRight, Zap, Info
} from "lucide-react";
import { cn } from "@/lib/utils";

const DOCS = [
  {
    id: "agent-role",
    title: "Agent Role & Responsibilities",
    icon: Shield,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <p>As a GarudaVPN support agent, your primary responsibility is to resolve customer issues efficiently while providing an exceptional experience.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>First Contact Resolution:</strong> Strive to resolve customer queries within the first interaction whenever possible.</li>
          <li><strong>Escalations:</strong> Use the Transfer feature to hand off complex technical issues to the Tier 2 or specialized subscription teams.</li>
          <li><strong>AI Assistance:</strong> Leverage the AI Agent to draft responses, but always review and personalize the message before sending.</li>
          <li><strong>SLA Targets:</strong> Maintain an average response time of under 3 minutes for Premium users and 10 minutes for Standard users.</li>
        </ul>
      </div>
    )
  },
  {
    id: "dashboard-guide",
    title: "How the Dashboard Works",
    icon: BookOpen,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <p>The Operations Command Center is designed to centralize your workflow.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Live Chats:</strong> Manage active conversations, approve AI drafts, and handle incoming queued requests.</li>
          <li><strong>Live Chat History:</strong> Review past resolved or closed conversations for context. You cannot reply to archived chats.</li>
          <li><strong>AI-Agent History:</strong> Monitor how the AI is responding autonomously. You can step into these loops if the AI makes an error.</li>
          <li><strong>Tickets:</strong> Track long-running issues that require asynchronous follow-ups or development team intervention.</li>
        </ul>
      </div>
    )
  },
  {
    id: "graphs-metrics",
    title: "Understanding Dashboard Metrics & Graphs",
    icon: BarChart3,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <p>The Overview page contains several key performance indicators (KPIs) and trend charts:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Ticket Volume Trend (Area Chart):</strong> Shows the historical workload over the past week, split by resolved vs escalated tickets.</li>
          <li><strong>SLA Performance (Line Chart):</strong> Tracks the average response time. The goal is to keep the line below the red target SLA marker.</li>
          <li><strong>CSAT Score (Line Chart):</strong> Customer Satisfaction Score out of 100%. Maintaining a score above 90% is the target.</li>
          <li><strong>Peak Hours Heatmap:</strong> A grid showing when ticket volume is highest. Red means critical volume, green means manageable.</li>
          <li><strong>Queue Status & Priority:</strong> Horizontal and stacked bars showing the current backlog of tickets waiting, in progress, and their priority levels (Critical, High, Medium, Low).</li>
        </ul>
      </div>
    )
  },
  {
    id: "customer-treatment",
    title: "Customer Treatment & Empathy Guidelines",
    icon: Users,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <p>Treating customers with empathy is our highest priority.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Acknowledge the Frustration:</strong> Always start by validating the customer&apos;s problem (e.g., "I understand how frustrating it is to have your connection drop").</li>
          <li><strong>Avoid Technical Jargon:</strong> Explain solutions in simple, non-technical terms unless the customer demonstrates technical proficiency.</li>
          <li><strong>De-escalation:</strong> If a customer is angry, remain calm and professional. Reassure them that you are taking ownership of their problem.</li>
          <li><strong>VIP/Premium Handling:</strong> Premium users expect white-glove service. Ensure their issues are addressed with extreme urgency.</li>
        </ul>
      </div>
    )
  },
  {
    id: "vpn-docs",
    title: "VPN Documentation & Troubleshooting",
    icon: Server,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <p>Common technical issues and their resolutions:</p>
        <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg p-4 space-y-3">
          <div>
            <h4 className="font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">1. Connection Drops (Error 503)</h4>
            <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs mt-1">Usually caused by ISP blocking specific ports. Instruct the user to switch the protocol from WireGuard to OpenVPN (TCP) in Settings &gt; Advanced.</p>
          </div>
          <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
          <div>
            <h4 className="font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">2. Slow Speeds</h4>
            <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs mt-1">Ask the user to run a speed test without the VPN, then connect to the geographically closest server to their physical location.</p>
          </div>
          <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
          <div>
            <h4 className="font-semibold text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">3. App Crashes on Launch (iOS)</h4>
            <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 text-xs mt-1">Instruct the user to clear the network cache via iPhone Settings &gt; General &gt; Transfer or Reset &gt; Reset Network Settings.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "faqs",
    title: "Frequently Asked Questions (FAQs)",
    icon: HelpCircle,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    content: (
      <div className="space-y-4 text-sm text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">
        <div className="space-y-3">
          <div>
            <strong className="text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 block">Q: How do I issue a refund?</strong>
            <span className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">A: Only Tier 2 Billing support can issue refunds. Transfer the chat to the "Subscription Team".</span>
          </div>
          <div>
            <strong className="text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 block">Q: Can I manually edit an AI-generated draft?</strong>
            <span className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">A: Yes, click the "Edit" button when hovering over the AI Draft inside the chat composer.</span>
          </div>
          <div>
            <strong className="text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 block">Q: How many devices can a user connect simultaneously?</strong>
            <span className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">A: Standard plans support 5 devices. Premium plans support up to 10 devices simultaneously.</span>
          </div>
        </div>
      </div>
    )
  }
];

export default function DocumentationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSection, setExpandedSection] = useState<string | null>("agent-role");

  const filteredDocs = DOCS.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.id.includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-zinc-950 overflow-hidden relative">
      {/* Header */}
      <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b border-zinc-100/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <BookOpen className="w-5 h-5 text-blue-400" />
          </div>
          <h1 className="text-xl font-semibold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100">Documentations Hub</h1>
        </div>
        
        <div className="relative w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500" />
          <input 
            type="text"
            placeholder="Search docs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-50/80 dark:bg-zinc-900/80 border border-zinc-100 dark:border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-500 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
          />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-blue-500/20 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
            <h2 className="text-2xl font-bold text-zinc-950 dark:text-white mb-2 relative z-10">Agent Knowledge Base</h2>
            <p className="text-blue-200/70 text-sm max-w-2xl relative z-10">
              Welcome to the central repository for all GarudaVPN support protocols, technical guidelines, and dashboard operations. Use this knowledge base to resolve customer issues accurately and efficiently.
            </p>
          </div>

          <div className="space-y-4 pb-20">
            {filteredDocs.length > 0 ? (
              filteredDocs.map((doc) => (
                <div 
                  key={doc.id}
                  className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100/80 dark:border-zinc-800/80 rounded-xl overflow-hidden transition-colors hover:border-zinc-200/80 dark:hover:border-zinc-700/80"
                >
                  <button
                    onClick={() => setExpandedSection(expandedSection === doc.id ? null : doc.id)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2.5 rounded-xl", doc.bg)}>
                        <doc.icon className={cn("w-5 h-5", doc.color)} />
                      </div>
                      <h3 className="text-lg font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">{doc.title}</h3>
                    </div>
                    <div className="text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                      {expandedSection === doc.id ? (
                        <ChevronDown className="w-5 h-5" />
                      ) : (
                        <ChevronRight className="w-5 h-5" />
                      )}
                    </div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {expandedSection === doc.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 pt-2 ml-[52px] border-t border-zinc-100/50 dark:border-zinc-800/50 mt-2">
                          {doc.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                <Info className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">No documents found</h3>
                <p className="text-zinc-400 mt-2">Learn how to setup and use Garuda VPN on Windows, macOS, iOS, and Android.</p>
                <p className="text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 text-sm mt-1">Try adjusting your search query.</p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
