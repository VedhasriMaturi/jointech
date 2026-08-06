import React, { useState } from 'react';
import { Settings, Key, Cpu, Users, Bell, Moon, Save, ShieldCheck } from 'lucide-react';

export const SettingsPage = () => {
  const [apiKey, setApiKey] = useState('••••••••••••••••••••••••••••••••');
  const [selectedModel, setSelectedModel] = useState('gemini-1.5-flash');
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    slackEscalations: true,
    weeklyReportEmail: true
  });

  const teamMembers = [
    { name: 'Alex Morgan', role: 'Admin Leader', email: 'alex@aphro.ai', status: 'Active' },
    { name: 'Sarah Jenkins', role: 'CX Specialist', email: 'sarah@aphro.ai', status: 'Active' },
    { name: 'David Chen', role: 'Support Agent', email: 'david@aphro.ai', status: 'Offline' },
  ];

  const handleSave = () => {
    alert('Settings updated successfully!');
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-400 mb-2">
            <Settings className="w-3.5 h-3.5" /> System & Model Configuration
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Platform Settings
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure themes, Google Gemini API keys, LLM models, team members, and alert notifications.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30 transition-all text-xs flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Preferences
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Model Selection & API Keys */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-4">
            <Cpu className="w-5 h-5 text-indigo-400" /> Model Selection & API Keys
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                Active AI Model Engine
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedModel('gemini-1.5-flash')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    selectedModel === 'gemini-1.5-flash'
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <span className="font-bold text-sm block text-white">Gemini 1.5 Flash</span>
                  <span className="text-[10px] text-slate-400">Sub-second response & sentiment</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedModel('gemini-1.5-pro')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    selectedModel === 'gemini-1.5-pro'
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  <span className="font-bold text-sm block text-white">Gemini 1.5 Pro</span>
                  <span className="text-[10px] text-slate-400">Deep reasoning & complex tickets</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 uppercase tracking-wider mb-2 font-mono">
                Google Gemini API Key
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Stored securely in server environment process.env.GEMINI_API_KEY</p>
            </div>
          </div>
        </div>

        {/* Team Members & Notifications */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800/80 pb-4">
            <Users className="w-5 h-5 text-purple-400" /> Team Members & Notifications
          </h3>

          <div className="space-y-3">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-white block">{member.name}</span>
                  <span className="text-[11px] text-slate-400">{member.email} • {member.role}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] ${
                  member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                }`}>
                  {member.status}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 space-y-2 text-xs">
            <label className="block font-semibold text-slate-300 uppercase tracking-wider font-mono">
              Notification Preferences
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.emailAlerts}
                  onChange={(e) => setNotifications({ ...notifications, emailAlerts: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
                />
                <span>Email alerts for high-risk frustrated sentiment</span>
              </label>
              <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.slackEscalations}
                  onChange={(e) => setNotifications({ ...notifications, slackEscalations: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
                />
                <span>Slack webhook notification on refund auto-approval</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
