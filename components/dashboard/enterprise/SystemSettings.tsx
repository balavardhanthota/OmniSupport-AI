import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Server, Zap, Database, Globe, Mail, MessageCircle, Phone, FileCode, CheckCircle2, AlertTriangle, XCircle, Loader2 } from "lucide-react";
import { MOCK_SYSTEM_HEALTH } from "@/lib/data/mock-enterprise";
import { cn } from "@/lib/utils";

export function SystemSettings() {
  const [loadingService, setLoadingService] = useState<string | null>(null);
  const [loadingApp, setLoadingApp] = useState<string | null>(null);

  const handleManageService = (serviceName: string) => {
    setLoadingService(serviceName);
    setTimeout(() => {
      setLoadingService(null);
      alert(`Management dashboard for ${serviceName} opened in new window.`);
    }, 1000);
  };

  const handleConfigureApp = (appName: string, status: string) => {
    setLoadingApp(appName);
    setTimeout(() => {
      setLoadingApp(null);
      if (status === 'Connected') {
        alert(`Configuration settings for ${appName} saved successfully.`);
      } else {
        alert(`Successfully connected to ${appName}.`);
      }
    }, 1500);
  };

  const integrations = [
    { name: "Slack", status: "Connected", icon: MessageCircle, color: "text-purple-500", bg: "bg-purple-500/10 border-purple-500/20" },
    { name: "Microsoft Teams", status: "Connected", icon: UsersIcon, color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/20" },
    { name: "WhatsApp API", status: "Connected", icon: Phone, color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20" },
    { name: "Telegram Bot", status: "Disconnected", icon: MessageCircle, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
    { name: "Twilio SMS", status: "Connected", icon: MessageSquareIcon, color: "text-red-500", bg: "bg-red-500/10 border-red-500/20" },
    { name: "OpenAI GPT-4", status: "Connected", icon: Zap, color: "text-zinc-100", bg: "bg-zinc-100/10 border-zinc-100/20" },
    { name: "Anthropic Claude", status: "API Error", icon: BrainIcon, color: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/20" },
    { name: "SendGrid Email", status: "Connected", icon: Mail, color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/20" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">System Health & Integrations</h2>
          <p className="text-zinc-400 mt-1 text-sm">Monitor global infrastructure status and third-party integrations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Server className="w-5 h-5 text-blue-500" /> Infrastructure Status
            </h3>
            <span className="text-xs text-zinc-500">Auto-updates every 30s</span>
          </div>

          <div className="space-y-3">
            {MOCK_SYSTEM_HEALTH.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", 
                    service.indicator === 'green' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                    service.indicator === 'yellow' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' :
                    'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
                  )} />
                  <span className="font-medium text-zinc-200">{service.service}</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-zinc-500">Latency</p>
                    <p className="text-sm font-mono text-zinc-300">{service.latency}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">Uptime</p>
                    <p className="text-sm font-mono text-zinc-300">{service.uptime}</p>
                  </div>
                  <div className={cn("text-xs font-medium px-2 py-1 rounded-md border w-24 text-center",
                    service.status === 'Operational' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    service.status === 'Degraded' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  )}>
                    {service.status}
                  </div>
                  <button 
                    onClick={() => handleManageService(service.service)}
                    disabled={loadingService === service.service}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors hidden sm:flex items-center gap-1 w-16 justify-end"
                  >
                    {loadingService === service.service ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      "Manage"
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Integrations */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-500" /> Connected Apps
            </h3>
            <button className="px-3 py-1.5 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 text-sm font-medium rounded-lg transition-colors border border-blue-500/20">
              + Add Integration
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {integrations.map((app, index) => (
              <div key={index} className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50 flex flex-col justify-between h-28 hover:border-zinc-700 transition-colors cursor-pointer group">
                <div className="flex items-start justify-between">
                  <div className={cn("p-2 rounded-lg border", app.bg)}>
                    <app.icon className={cn("w-5 h-5", app.color)} />
                  </div>
                  {app.status === 'Connected' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : app.status === 'Disconnected' ? (
                    <XCircle className="w-4 h-4 text-zinc-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                  )}
                </div>
                <div className="flex items-end justify-between mt-2">
                  <div>
                    <h4 className="font-medium text-zinc-200 group-hover:text-white transition-colors">{app.name}</h4>
                    <p className={cn("text-xs mt-0.5", 
                      app.status === 'Connected' ? 'text-emerald-500/70' : 
                      app.status === 'Disconnected' ? 'text-zinc-600' : 'text-amber-500/70'
                    )}>{app.status}</p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleConfigureApp(app.name, app.status);
                    }}
                    disabled={loadingApp === app.name}
                    className="text-xs text-zinc-400 hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-1"
                  >
                    {loadingApp === app.name ? (
                      <><Loader2 className="w-3 h-3 animate-spin" /> Loading</>
                    ) : (
                      app.status === 'Connected' ? 'Configure' : 'Connect'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  );
}

function BrainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}
