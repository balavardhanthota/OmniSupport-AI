import { Sidebar } from "@/components/navigation/Sidebar";
import { Suspense } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950 text-zinc-50">
      {/* Sidebar Navigation */}
      <Suspense fallback={<div className="w-[80px] lg:w-[280px] border-r border-zinc-100/50 dark:border-zinc-800/50 shrink-0 bg-zinc-50/50 dark:bg-zinc-900/50" />}>
        <Sidebar />
      </Suspense>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {children}
      </main>
    </div>
  );
}
