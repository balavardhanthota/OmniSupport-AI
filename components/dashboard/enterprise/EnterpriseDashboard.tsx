"use client";

import { useSearchParams } from "next/navigation";
import { EnterpriseOverview } from "./EnterpriseOverview";
import { QueueManagement } from "./QueueManagement";
import { WorkforceManagement } from "./WorkforceManagement";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { SystemSettings } from "./SystemSettings";
import { AuditAndReports } from "./AuditAndReports";
import { LiveOperations } from "./LiveOperations";
import { Companies } from "./Companies";
import { Tickets } from "./Tickets";
import { BillingAndPayments } from "./BillingAndPayments";

export function EnterpriseDashboard() {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth bg-zinc-950">
      <div className="absolute inset-0 bg-blue-900/5 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-zinc-950 to-zinc-950 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 py-8 space-y-6">
        {tab === 'overview' && <EnterpriseOverview />}
        {tab === 'live-ops' && <LiveOperations />}
        {tab === 'queues' && <QueueManagement />}
        {tab === 'workforce' && <WorkforceManagement />}
        {tab === 'companies' && <Companies />}
        {tab === 'tickets' && <Tickets />}
        {tab === 'payments' && <BillingAndPayments />}
        {tab === 'analytics' && <AnalyticsDashboard />}
        {tab === 'reports' && <AuditAndReports />}
        {tab === 'health' && <SystemSettings />}
      </div>
    </div>
  );
}
