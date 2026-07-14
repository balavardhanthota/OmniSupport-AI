"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setIsLoading(true);
      const { user, token } = await authService.login(email, password);
      login(user, token);
      toast.success("Successfully logged in!");
      
      if (user.role === 'SUPERADMIN') {
        router.push("/dashboard");
      } else {
        router.push("/chat");
      }
    } catch (error) {
      toast.error("Invalid credentials. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-md px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-60 h-20 mb-6 bg-white rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.3)] overflow-hidden">
            <img src="/logo.png" alt="Garuda VPN" className="w-full h-full object-contain scale-[2]" />
          </div>
          <h1 className="text-3xl font-semibold text-zinc-950 dark:text-white tracking-tight mb-2">Garuda VPN</h1>
          <p className="text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400">Agent Workspace Login</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-100 dark:border-zinc-800 rounded-3xl p-8 shadow-lg dark:shadow-2xl"
        >
          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">Email Address</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
                  <UserIcon className="w-5 h-5" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@garudavpn.com" 
                  className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-zinc-200 dark:text-zinc-700 dark:dark:text-zinc-700 dark:dark:dark:text-zinc-300">Password</label>
                <a href="#" className="text-xs text-blue-400 hover:text-blue-300">Forgot?</a>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 dark:text-white rounded-xl py-3 font-medium transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
            >
              {isLoading ? "Signing In..." : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-zinc-100/50 dark:border-zinc-800/50 text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">
              Secure enterprise portal. Authorized access only.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
