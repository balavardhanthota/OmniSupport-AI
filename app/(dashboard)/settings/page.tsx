"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTheme } from "next-themes";
import { User, Bell, Shield, Paintbrush, Save, RefreshCw, Database } from "lucide-react";

const settingsSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: z.string(),
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  theme: z.enum(["dark", "light", "system"])
});

type SettingsValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const { theme, setTheme } = useTheme();
  const [trainingData, setTrainingData] = useState<unknown[]>([]);

  // Load training data on mount
  useEffect(() => {
    const data = localStorage.getItem("training_submitted");
    if (data) {
      setTrainingData(JSON.parse(data));
    }
  }, []);

  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      fullName: "Agent Smith",
      email: "smith@garudavpn.com",
      role: "Senior Support Agent",
      emailNotifications: true,
      pushNotifications: true,
      theme: "dark"
    }
  });

  const onSubmit = async (data: SettingsValues) => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Saved settings:", data);
    setIsSaving(false);
    // In a real app, we'd show a toast here
  };

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-zinc-950 overflow-y-auto">
      <header className="p-8 pb-4">
        <h1 className="text-2xl font-bold text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100">Settings</h1>
        <p className="text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 mt-1">Manage your account preferences and application settings.</p>
      </header>

      <div className="flex flex-1 px-8 pb-8 gap-8">
        
        {/* Settings Sidebar */}
        <aside className="w-64 shrink-0 space-y-1">
          <button 
            onClick={() => setActiveTab("profile")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300'}`}
          >
            <User className="w-4 h-4" /> Profile
          </button>
          <button 
            onClick={() => setActiveTab("notifications")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'notifications' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300'}`}
          >
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button 
            onClick={() => setActiveTab("appearance")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'appearance' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300'}`}
          >
            <Paintbrush className="w-4 h-4" /> Appearance
          </button>
          <button 
            onClick={() => setActiveTab("security")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'security' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300'}`}
          >
            <Shield className="w-4 h-4" /> Security
          </button>
          <button 
            onClick={() => setActiveTab("training")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'training' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900 hover:text-zinc-200 dark:hover:text-zinc-700 dark:dark:hover:text-zinc-700 dark:dark:dark:hover:text-zinc-300'}`}
          >
            <Database className="w-4 h-4" /> Training Data
          </button>
        </aside>

        {/* Settings Content */}
        <main className="flex-1 max-w-3xl">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            {activeTab === "profile" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-4">Personal Information</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1.5">Full Name</label>
                      <input 
                        {...form.register("fullName")}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      />
                      {form.formState.errors.fullName && <p className="text-red-400 text-xs mt-1">{form.formState.errors.fullName.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1.5">Email Address</label>
                      <input 
                        {...form.register("email")}
                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                      />
                      {form.formState.errors.email && <p className="text-red-400 text-xs mt-1">{form.formState.errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-zinc-300 dark:text-zinc-600 dark:dark:text-zinc-600 dark:dark:dark:text-zinc-400 mb-1.5">Role</label>
                      <input 
                        {...form.register("role")}
                        disabled
                        className="w-full bg-white/50 dark:bg-zinc-950/50 border border-zinc-100/50 dark:border-zinc-800/50 rounded-lg px-4 py-2 text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-4">Notification Preferences</h3>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl cursor-pointer">
                      <div>
                        <p className="font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">Email Notifications</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">Receive daily summaries and high-priority alerts.</p>
                      </div>
                      <input type="checkbox" {...form.register("emailNotifications")} className="w-4 h-4 rounded border-zinc-200 dark:border-zinc-700 text-blue-500 focus:ring-blue-500/50 bg-zinc-50 dark:bg-zinc-900" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl cursor-pointer">
                      <div>
                        <p className="font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200">Push Notifications</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-500 dark:dark:text-zinc-500 dark:dark:dark:text-zinc-500">Get instant alerts for new assigned tickets.</p>
                      </div>
                      <input type="checkbox" {...form.register("pushNotifications")} className="w-4 h-4 rounded border-zinc-200 dark:border-zinc-700 text-blue-500 focus:ring-blue-500/50 bg-zinc-50 dark:bg-zinc-900" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "appearance" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-4">Theme Settings</h3>
                  
                  <div className="grid grid-cols-3 gap-4">
                    {['dark', 'light', 'system'].map((themeOption) => (
                      <label key={themeOption} className={`border rounded-xl p-4 cursor-pointer transition-colors ${form.watch("theme") === themeOption ? 'border-blue-500 bg-blue-500/10' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-950 dark:hover:bg-zinc-50 dark:dark:hover:bg-zinc-50 dark:dark:dark:hover:bg-zinc-900'}`}>
                        <input 
                          type="radio" 
                          value={themeOption} 
                          {...form.register("theme", {
                            onChange: (e) => setTheme(e.target.value)
                          })} 
                          className="sr-only" 
                        />
                        <div className="font-medium text-zinc-100 dark:text-zinc-800 dark:dark:text-zinc-800 dark:dark:dark:text-zinc-200 capitalize text-center">{themeOption}</div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "training" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-zinc-50 dark:text-zinc-900 dark:dark:text-zinc-900 dark:dark:dark:text-zinc-100 mb-4">Submitted Training Data</h3>
                  {trainingData.length === 0 ? (
                    <p className="text-sm text-zinc-500">No training data submitted yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {trainingData.map((data, idx) => (
                        <div key={idx} className="p-4 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl">
                          <p className="text-sm font-medium text-zinc-100 dark:text-zinc-800 mb-2">Ticket: {data.ticketId}</p>
                          <p className="text-sm text-zinc-500 mb-2"><strong>AI Draft:</strong> {data.aiDraft}</p>
                          <p className="text-sm text-zinc-500"><strong>Agent Correction:</strong> {data.agentCorrection}</p>
                          <p className="text-xs text-zinc-400 mt-2">Submitted: {new Date(data.submittedAt).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button 
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-zinc-950 dark:text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </main>

      </div>
    </div>
  );
}
