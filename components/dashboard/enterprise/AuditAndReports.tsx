import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Download, Calendar as CalendarIcon, FileText, User, ShieldAlert, CheckCircle2, Clock, Building2, X } from "lucide-react";
import { MOCK_AUDIT_LOGS } from "@/lib/data/mock-enterprise";

export function AuditAndReports() {
  const [activeTab, setActiveTab] = useState<'audit' | 'reports'>('audit');
  const [selectedLog, setSelectedLog] = useState<any>(null);

  const handleDownloadCSV = (reportName: string) => {
    // Generate a mock CSV based on the report name
    const headers = ["ID", "Timestamp", "User", "Company", "Action", "Details"];
    const rows = MOCK_AUDIT_LOGS.map(log => 
      [log.id, log.timestamp, log.user, log.company, log.action, `"${log.details}"`].join(",")
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${reportName.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Audit & Reports</h2>
          <p className="text-zinc-400 mt-1 text-sm">Track system changes and generate comprehensive performance reports.</p>
        </div>
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'audit' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Audit Logs
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'reports' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            Reports
          </button>
        </div>
      </div>

      {activeTab === 'audit' ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl overflow-hidden"
        >
          <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-950/50">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search audit logs..." 
                className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-sm text-white transition-colors">
              <FilterIcon className="w-4 h-4" /> Filter by Date
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="bg-zinc-950/50 border-b border-zinc-800/80 text-xs uppercase font-semibold text-zinc-500">
                <tr>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">User / System</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Details</th>
                  <th className="px-6 py-4 text-right">Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {MOCK_AUDIT_LOGS.map((log) => (
                  <tr key={log.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Clock className="w-4 h-4 text-zinc-500" />
                        {new Date(log.timestamp).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-white font-medium">
                        {log.user === 'System' ? <ServerIcon className="w-4 h-4 text-blue-500" /> : <User className="w-4 h-4 text-zinc-400" />}
                        {log.user}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Building2 className="w-4 h-4 text-zinc-500" />
                        {log.company}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-zinc-800 text-zinc-300 text-xs font-medium">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-300">{log.details}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedLog(log)}
                        className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <ReportCard 
            title="Daily Operations Summary" 
            desc="Generates a full breakdown of today's agent performance, ticket volume, and queue metrics." 
            icon={CalendarIcon} 
            color="text-blue-500" 
            bg="bg-blue-500/10 border-blue-500/20" 
            onDownload={() => handleDownloadCSV("Daily_Operations_Summary")}
          />
          <ReportCard 
            title="Weekly AI Performance" 
            desc="Detailed review of AI suggestion acceptance, edits, and automated resolution rates." 
            icon={BrainIcon} 
            color="text-purple-500" 
            bg="bg-purple-500/10 border-purple-500/20" 
            onDownload={() => handleDownloadCSV("Weekly_AI_Performance")}
          />
          <ReportCard 
            title="Monthly SLA Compliance" 
            desc="Tracks SLA breaches, average response times, and team-by-team compliance data." 
            icon={ShieldAlert} 
            color="text-emerald-500" 
            bg="bg-emerald-500/10 border-emerald-500/20" 
            onDownload={() => handleDownloadCSV("Monthly_SLA_Compliance")}
          />
          <ReportCard 
            title="Agent Attendance Log" 
            desc="Timesheet data including logins, logouts, breaks, and total hours worked." 
            icon={Clock} 
            color="text-amber-500" 
            bg="bg-amber-500/10 border-amber-500/20" 
            onDownload={() => handleDownloadCSV("Agent_Attendance_Log")}
          />
          <ReportCard 
            title="CSAT & Feedback" 
            desc="Aggregated customer ratings and written feedback for all resolved interactions." 
            icon={CheckCircle2} 
            color="text-pink-500" 
            bg="bg-pink-500/10 border-pink-500/20" 
            onDownload={() => handleDownloadCSV("CSAT_And_Feedback")}
          />
        </motion.div>
      )}

      {/* View Details Modal */}
      <AnimatePresence>
        {selectedLog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedLog(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-800/80 bg-zinc-950/50">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" /> Audit Log Details
                </h3>
                <button 
                  onClick={() => setSelectedLog(null)}
                  className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Log ID</p>
                  <p className="text-sm text-white font-mono">{selectedLog.id}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Timestamp</p>
                    <p className="text-sm text-white">{new Date(selectedLog.timestamp).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">User / System</p>
                    <p className="text-sm text-white">{selectedLog.user}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Company</p>
                    <p className="text-sm text-white">{selectedLog.company}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Action Type</p>
                    <span className="inline-flex items-center px-2 py-1 rounded-md bg-zinc-800 text-zinc-300 text-xs font-medium">
                      {selectedLog.action}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Detailed Description</p>
                  <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800/50">
                    <p className="text-sm text-zinc-300">{selectedLog.details}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-zinc-800/80 bg-zinc-950/50 flex justify-end">
                <button 
                  onClick={() => setSelectedLog(null)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ReportCard({ title, desc, icon: Icon, color, bg, onDownload }: any) {
  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl border ${bg}`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 mb-6 flex-1">{desc}</p>
      <button 
        onClick={onDownload}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 text-sm font-medium rounded-lg transition-colors border border-blue-500/20"
      >
        <Download className="w-4 h-4" /> Generate CSV
      </button>
    </div>
  );
}

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  );
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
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
