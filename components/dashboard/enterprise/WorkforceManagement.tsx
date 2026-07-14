import { useState } from "react";
import { motion } from "framer-motion";
import { Users, UserCheck, Shield, Check, X, Search, Filter } from "lucide-react";
import { AgentManagement } from "./AgentManagement";
import { TeamManagement } from "./TeamManagement";

const MOCK_ROLES = [
  { id: '1', name: 'Super Admin', description: 'Full access to all modules and billing', users: 2, permissions: { dashboard: true, agents: true, queues: true, tickets: true, billing: true, settings: true } },
  { id: '2', name: 'Team Lead', description: 'Can manage agents and view reports for their team', users: 4, permissions: { dashboard: true, agents: true, queues: true, tickets: true, billing: false, settings: false } },
  { id: '3', name: 'Support Agent', description: 'Can handle tickets and view queues', users: 15, permissions: { dashboard: true, agents: false, queues: true, tickets: true, billing: false, settings: false } },
  { id: '4', name: 'Billing Specialist', description: 'Access to billing and payments only', users: 3, permissions: { dashboard: true, agents: false, queues: false, tickets: true, billing: true, settings: false } },
];

export function WorkforceManagement() {
  const [activeTab, setActiveTab] = useState<'agents' | 'teams'>('teams');

  return (
    <div className="space-y-6">
      <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-1 w-fit mb-6">
        <button 
          onClick={() => setActiveTab('teams')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'teams' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          <UserCheck className="w-4 h-4" /> Teams
        </button>
        <button 
          onClick={() => setActiveTab('agents')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'agents' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          <Users className="w-4 h-4" /> Agents
        </button>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'teams' && <TeamManagement />}
        {activeTab === 'agents' && (
          <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800/50">
            <AgentManagement />
          </div>
        )}
      </motion.div>
    </div>
  );
}
