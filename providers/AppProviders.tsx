"use client";

import { ThemeProvider } from "next-themes";
import { ToastProvider } from "./ToastProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <ToastProvider />
      {children}
    </ThemeProvider>
  );
}
