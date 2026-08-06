import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, MessageSquare, Users, BookOpen, 
  Zap, FileText, Settings, BarChart3, Sparkles 
} from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { to: '/', label: 'Executive Dashboard', icon: LayoutDashboard },
    { to: '/chat', label: 'AI Support Chat', icon: MessageSquare },
    { to: '/customer-360', label: 'Customer 360 & Journey', icon: Users },
    { to: '/knowledge-base', label: 'Knowledge Base', icon: BookOpen },
    { to: '/automation', label: 'Automation & Smart AI', icon: Zap },
    { to: '/analytics', label: 'Executive Analytics', icon: BarChart3 },
    { to: '/reports', label: 'Reports & Exports', icon: FileText },
    { to: '/settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-950/80 backdrop-blur-xl p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
            CX Engine Workspace
          </p>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/20 text-indigo-300 border border-indigo-500/30 shadow-md shadow-indigo-500/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-indigo-400" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
            Model Engine
          </p>
          <div className="mt-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Gemini 1.5 Flash</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Active
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Emotion Model</span>
              <span className="text-indigo-400 font-mono text-[11px]">v3 Real-Time</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-purple-950/40 border border-indigo-500/30 text-xs space-y-2">
        <div className="flex items-center gap-2 text-indigo-300 font-semibold">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Aphro CX AI</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed">
          Real-time customer journey tracking, automated refunds, and 360° sentiment monitoring.
        </p>
      </div>
    </aside>
  );
};
