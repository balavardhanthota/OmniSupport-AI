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
  const [activeTab, setActiveTab] = useState<'agents' | 'teams' | 'permissions'>('teams');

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
        <button 
          onClick={() => setActiveTab('permissions')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'permissions' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          <Shield className="w-4 h-4" /> Permissions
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
        {activeTab === 'permissions' && (
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/80 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-500" />
                  Role-Based Access Control
                </h3>
                <p className="text-sm text-zinc-400 mt-1">Manage permissions, custom roles, and security policies.</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-900/20">
                + Create Role
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-zinc-400">
                <thead className="bg-zinc-950/30 border-b border-zinc-800/80 text-xs uppercase font-semibold text-zinc-500">
                  <tr>
                    <th className="px-6 py-4">Role Name</th>
                    <th className="px-6 py-4 text-center">Dashboard</th>
                    <th className="px-6 py-4 text-center">Agents</th>
                    <th className="px-6 py-4 text-center">Queues</th>
                    <th className="px-6 py-4 text-center">Tickets</th>
                    <th className="px-6 py-4 text-center">Billing</th>
                    <th className="px-6 py-4 text-center">Settings</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {MOCK_ROLES.map((role) => (
                    <tr key={role.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-medium text-white">{role.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{role.users} assigned users</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.dashboard ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.agents ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.queues ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.tickets ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.billing ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {role.permissions.settings ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-zinc-600 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-sm font-medium text-blue-400 hover:text-blue-300">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
