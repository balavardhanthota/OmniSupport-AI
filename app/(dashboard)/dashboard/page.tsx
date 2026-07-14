"use client";

import { useAuthStore } from "@/store/authStore";
import { AgentDashboard } from "@/components/dashboard/AgentDashboard";
import { EnterpriseDashboard } from "@/components/dashboard/enterprise/EnterpriseDashboard";
import { Suspense } from "react";

export default function DashboardRouter() {
  const user = useAuthStore((state) => state.user);

  if (user?.role === "SUPERADMIN") {
    return (
      <Suspense fallback={<div className="p-8 text-zinc-400">Loading Enterprise Operations...</div>}>
        <EnterpriseDashboard />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<div className="p-8 text-zinc-400">Loading Agent Operations...</div>}>
      <AgentDashboard />
    </Suspense>
  );
}
