import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, 
  TrendingUp, 
  Users, 
  AlertCircle, 
  Search, 
  Filter, 
  Download,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  X,
  CheckCircle2,
  XCircle,
  EyeOff,
  MessageCircle,
  Mail,
  Globe,
  Phone,
  Lock
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

// Helper to generate mock data
const generateMockUsers = (count: number) => {
  const plans = ["Basic", "Pro", "Premium", "Enterprise"];
  const statuses = ["Active", "Active", "Active", "Active", "Past Due", "Failed"];
  const sources = ["WhatsApp", "Email", "Web", "App"];
  const deviceTypes = ["Mobile", "Desktop", "Tablet", "Web Browser"];
  const companies = ["Acme Corp", "Global Tech", "Stark Solutions", "Wayne Ent.", "Cyberdyne Systems", "Oscorp", "Umbrella Corp", "LexCorp"];
  const paymentMethods = ["Visa ending in 4242", "Mastercard ending in 8819", "Amex ending in 1002", "PayPal", "Apple Pay"];

  return Array.from({ length: count }).map((_, i) => {
    const id = `U-${1000 + i}`;
    const plan = plans[i % plans.length];
    const status = statuses[(i * 3) % statuses.length]; // multiply by 3 to shuffle a bit
    const connectedVia = sources[(i * 2) % sources.length];
    const deviceType = deviceTypes[(i * 5) % deviceTypes.length];
    const company = companies[(i * 7) % companies.length] + (i > 7 ? ` ${i}` : "");
    const paymentMethod = paymentMethods[(i * 11) % paymentMethods.length];
    
    // Create some fake history based on status
    const history = [];
    let amount = plan === "Enterprise" ? "$12,000" : plan === "Premium" ? "$999" : plan === "Pro" ? "$499" : "$49";
    if (status === "Active") {
      history.push({ id: `PAY-${9000 + i}`, date: "2026-07-01", amount, status: "Success" });
    } else {
      history.push({ id: `PAY-${9000 + i}`, date: "2026-07-01", amount, status: "Failed" });
      if (i % 2 === 0) {
        history.push({ id: `PAY-${8000 + i}`, date: "2026-06-01", amount, status: "Success" });
      }
    }

    return {
      id,
      name: `User ${i + 1}`,
      companyName: company,
      email: `user${i+1}@${company.toLowerCase().replace(/[^a-z]/g, '')}.com`,
      phone: `+1 (555) 019-${(2000 + i).toString().padStart(4, '0')}`,
      plan,
      paymentMethod,
      status,
      connectedVia,
      deviceType,
      lastPayment: "2026-07-01",
      history
    };
  });
};

const ALL_USERS_DATA = generateMockUsers(300);

export function BillingAndPayments() {
  const user = useAuthStore((state) => state.user);
  const isSuperAdmin = user?.role === "SUPERADMIN";
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<typeof ALL_USERS_DATA[0] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter users based on search
  const filteredUsers = useMemo(() => {
    return ALL_USERS_DATA.filter(u => 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  // Dynamically calculate funnel
  const activeCount = ALL_USERS_DATA.filter(u => u.status === 'Active').length;
  const processedCount = activeCount + ALL_USERS_DATA.filter(u => u.status === 'Past Due').length;
  const detailsEnteredCount = processedCount + Math.floor(processedCount * 0.2); 
  const checkoutStartedCount = detailsEnteredCount + Math.floor(detailsEnteredCount * 0.3);

  const FUNNEL_DATA = [
    { step: "Checkout Started", count: checkoutStartedCount, percentage: 100 },
    { step: "Payment Details Entered", count: detailsEnteredCount, percentage: Math.round((detailsEnteredCount/checkoutStartedCount)*100) },
    { step: "Payment Processed", count: processedCount, percentage: Math.round((processedCount/checkoutStartedCount)*100) },
    { step: "Subscription Active", count: activeCount, percentage: Math.round((activeCount/checkoutStartedCount)*100) }
  ];

  const getSourceIcon = (source: string) => {
    switch(source) {
      case 'WhatsApp': return <MessageCircle className="w-4 h-4 text-emerald-500" />;
      case 'Email': return <Mail className="w-4 h-4 text-blue-500" />;
      case 'Web': return <Globe className="w-4 h-4 text-indigo-500" />;
      default: return <Phone className="w-4 h-4 text-zinc-400" />;
    }
  }

  // Reset pagination on search
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-blue-500" />
            Billing & Payments
          </h1>
          <p className="text-zinc-400 mt-1">Manage {ALL_USERS_DATA.length} active customer subscriptions, track payment flows, and monitor revenue.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "MRR", value: "$428,500", trend: "+12.5%", icon: TrendingUp, color: "text-emerald-500" },
          { label: "Active Subscriptions", value: activeCount.toLocaleString(), trend: "+4.2%", icon: ShieldCheck, color: "text-blue-500" },
          { label: "Failed Payments (30d)", value: ALL_USERS_DATA.filter(u => u.status === 'Failed').length.toString(), trend: "-2.1%", icon: AlertCircle, color: "text-rose-500" },
          { label: "Avg. Drop-off Rate", value: (100 - Math.round((activeCount/checkoutStartedCount)*100)) + "%", trend: "+1.5%", icon: Users, color: "text-amber-500" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 bg-zinc-900/50 border border-zinc-800/50 rounded-xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg bg-zinc-800/50 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium ${
                stat.trend.startsWith('+') && stat.label !== "Avg. Drop-off Rate" && stat.label !== "Failed Payments (30d)" ? 'text-emerald-500' : 
                stat.trend.startsWith('-') && (stat.label === "Avg. Drop-off Rate" || stat.label === "Failed Payments (30d)") ? 'text-emerald-500' : 
                'text-rose-500'
              }`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-sm text-zinc-400">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Payment Flow Funnel (Super Admin Only) */}
      {isSuperAdmin && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-white mb-6">Checkout & Payment Flow (Integrated with Active Billing Data)</h2>
          <div className="space-y-4">
            {FUNNEL_DATA.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-zinc-300">{step.step}</span>
                  <span className="text-sm text-zinc-400">{step.count.toLocaleString()} users ({step.percentage}%)</span>
                </div>
                <div className="h-4 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${step.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                    className={`h-full rounded-full ${
                      i === 0 ? 'bg-blue-500' : 
                      i === 1 ? 'bg-blue-400' : 
                      i === 2 ? 'bg-emerald-400' : 
                      'bg-emerald-500'
                    }`}
                  />
                </div>
                {i < FUNNEL_DATA.length - 1 && (
                  <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-rose-400 font-medium z-10 bg-zinc-950 px-2 py-0.5 rounded-full border border-zinc-800">
                    Drop-off: {FUNNEL_DATA[i].percentage - FUNNEL_DATA[i+1].percentage}% ({(FUNNEL_DATA[i].count - FUNNEL_DATA[i+1].count).toLocaleString()})
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* User Payments Table */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">Customer Billing Details ({filteredUsers.length})</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search customers or companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <button className="p-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-900/80 text-zinc-400 border-b border-zinc-800/50">
              <tr>
                <th className="px-6 py-4 font-medium">CUSTOMER / COMPANY</th>
                <th className="px-6 py-4 font-medium">CONTACT INFO</th>
                <th className="px-6 py-4 font-medium">SOURCE</th>
                <th className="px-6 py-4 font-medium">DEVICE TYPE</th>
                <th className="px-6 py-4 font-medium">PLAN TYPE</th>
                <th className="px-6 py-4 font-medium">PAYMENT METHOD</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{user.name}</div>
                    <div className="text-xs text-zinc-500">{user.companyName} ({user.id})</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-zinc-300">{user.email}</div>
                    <div className="text-xs text-zinc-500">{user.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-zinc-300">
                      {getSourceIcon(user.connectedVia)}
                      {user.connectedVia}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-zinc-300 text-sm">{user.deviceType}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      user.plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                      user.plan === 'Premium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      user.plan === 'Pro' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                      'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {isSuperAdmin ? (
                      <div className="flex items-center gap-2 text-zinc-300">
                        <CreditCard className="w-4 h-4 text-zinc-500" />
                        {user.paymentMethod}
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-zinc-500">
                        <EyeOff className="w-3.5 h-3.5" /> Hidden
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedUser(user)}
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors text-xs font-medium"
                    >
                      View History <ChevronRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-zinc-800/50 flex items-center justify-between">
            <div className="text-sm text-zinc-400">
              Showing <span className="font-medium text-white">{((currentPage - 1) * itemsPerPage) + 1}</span> to <span className="font-medium text-white">{Math.min(currentPage * itemsPerPage, filteredUsers.length)}</span> of <span className="font-medium text-white">{filteredUsers.length}</span> results
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-sm font-medium text-white px-2">
                Page {currentPage} of {totalPages}
              </div>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Payment History Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedUser(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedUser.name} - {selectedUser.companyName}</h3>
                  <p className="text-sm text-zinc-400 mt-1">Payment History & Details</p>
                </div>
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                {!isSuperAdmin ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4 border border-zinc-800">
                      <Lock className="w-8 h-8 text-zinc-500" />
                    </div>
                    <h4 className="text-lg font-medium text-white mb-2">Access Restricted</h4>
                    <p className="text-sm text-zinc-400 max-w-sm">
                      Only Super Administrators have permission to view detailed transaction histories and payment IDs.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                      <div>
                        <div className="text-xs text-zinc-500 mb-1">Current Plan</div>
                        <div className="text-sm font-medium text-white">{selectedUser.plan}</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 mb-1">Payment Method</div>
                        <div className="text-sm font-medium text-white">{selectedUser.paymentMethod}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white mb-4">Transaction History</h4>
                      <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                        {selectedUser.history.map((tx) => (
                          <div key={tx.id} className="flex items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-lg hover:bg-zinc-900/50 transition-colors">
                            <div className="flex items-center gap-4">
                              {tx.status === "Success" ? (
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                </div>
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center">
                                  <XCircle className="w-5 h-5 text-rose-500" />
                                </div>
                              )}
                              <div>
                                <div className="text-sm font-medium text-white">{tx.id}</div>
                                <div className="text-xs text-zinc-400">{tx.date}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-bold text-white">{tx.amount}</div>
                              <div className={`text-xs font-medium ${tx.status === "Success" ? "text-emerald-500" : "text-rose-500"}`}>
                                {tx.status}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
