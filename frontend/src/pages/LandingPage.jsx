import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Smile, Flame, AlertTriangle, Bot, TrendingUp, Sparkles, 
  ArrowRight, ShieldCheck, Zap, Layers, RefreshCw, CheckCircle2 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

export const LandingPage = () => {
  const sentimentTrendData = [
    { time: '09:00', csat: 88, active: 32, positive: 70 },
    { time: '11:00', csat: 90, active: 45, positive: 74 },
    { time: '13:00', csat: 89, active: 58, positive: 72 },
    { time: '15:00', csat: 91, active: 52, positive: 78 },
    { time: '17:00', csat: 93, active: 48, positive: 82 },
    { time: '19:00', csat: 92, active: 41, positive: 80 },
  ];

  const topIssuesData = [
    { issue: 'Refund Status / Delays', volume: 142, percentage: 38, severity: 'High' },
    { issue: 'Shipping Address Changes', volume: 98, percentage: 26, severity: 'Medium' },
    { issue: 'Payment Gateway Timeout', volume: 74, percentage: 20, severity: 'High' },
    { issue: 'Product Warranty Registration', volume: 56, percentage: 16, severity: 'Low' },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Real-Time CX Executive Platform
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Today's Executive CX Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Live aggregated metrics, sentiment trend analysis, top friction drivers, and automated AI recommendations.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/chat"
            className="px-5 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/25 transition-all text-xs flex items-center gap-2"
          >
            <Bot className="w-4 h-4" /> Open AI Agent Workspace
          </Link>
          <Link
            to="/customer-360"
            className="px-5 py-2.5 rounded-xl font-semibold bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all text-xs flex items-center gap-2"
          >
            Customer 360 & Journey
          </Link>
        </div>
      </div>

      {/* 1. Today's Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 🙂 Customer Satisfaction */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-slate-950 border border-emerald-500/30 backdrop-blur-md hover:scale-[1.02] transition-transform shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono">
              Customer Satisfaction
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Smile className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-4xl font-black text-white">92%</span>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
              +4.2% today
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Based on post-chat sentiment ratings</p>
        </div>

        {/* 🔥 Active Conversations */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-slate-900/80 to-slate-950 border border-amber-500/30 backdrop-blur-md hover:scale-[1.02] transition-transform shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider font-mono">
              Active Conversations
            </span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-4xl font-black text-white">48</span>
            <span className="text-xs font-mono text-slate-400">12 AI queue</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Live concurrent support sessions</p>
        </div>

        {/* ⚠️ High-Risk Customers */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-500/10 via-slate-900/80 to-slate-950 border border-rose-500/30 backdrop-blur-md hover:scale-[1.02] transition-transform shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider font-mono">
              High-Risk Customers
            </span>
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-4xl font-black text-white">7</span>
            <span className="text-xs font-semibold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/30">
              Action Needed
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Frustrated sentiment score {'>'} 80%</p>
        </div>

        {/* 🤖 AI Resolution Rate */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-slate-900/80 to-slate-950 border border-indigo-500/30 backdrop-blur-md hover:scale-[1.02] transition-transform shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono">
              AI Resolution Rate
            </span>
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
              <Bot className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-4xl font-black text-white">84%</span>
            <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/30">
              Zero escalation
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Self-serve resolution with Gemini</p>
        </div>
      </div>

      {/* Main Charts & Analytics Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Sentiment & CSAT Trend Graphs */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                Sentiment & Customer Satisfaction Trend
              </h2>
              <p className="text-xs text-slate-400 font-mono">Intraday CSAT tracking vs Active Session Volume</p>
            </div>
            <span className="text-xs bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full font-mono border border-indigo-500/20">
              Live Hourly Feed
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sentimentTrendData}>
                <defs>
                  <linearGradient id="colorCsat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[40, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="csat" stroke="#10b981" fillOpacity={1} fill="url(#colorCsat)" name="CSAT %" strokeWidth={2} />
                <Area type="monotone" dataKey="positive" stroke="#6366f1" fillOpacity={1} fill="url(#colorActive)" name="Positive %" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Top Issues Today Block */}
          <div className="border-t border-slate-800/80 pt-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Top Customer Friction Points Today
            </h3>
            <div className="space-y-3">
              {topIssuesData.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center font-mono font-bold text-indigo-400">
                      #{idx + 1}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-200 block">{item.issue}</span>
                      <span className="text-[11px] text-slate-400">{item.volume} reported cases today</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800 hidden sm:block">
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full" style={{ width: `${item.percentage}%` }} />
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                      item.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {item.severity} Impact
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Recommendations Highlight Panel */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border-indigo-500/30 bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-950 space-y-4">
            <div className="flex items-center gap-3 border-b border-indigo-500/20 pb-4">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Gemini Strategic AI Recommendations</h3>
                <p className="text-xs text-indigo-300/80 font-mono">Automated real-time action triggers</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-slate-950/90 border border-indigo-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-indigo-400 font-bold">RECOMMENDATION #1</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">Auto Coupon</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Offer <strong>10% Discount Code</strong> to John Doe (High LTV). Customer sentiment dropped in last 2 chats due to delivery delay.
                </p>
                <button 
                  onClick={() => alert('10% Coupon code "LOYALTY10" dispatched to John Doe via SMS & Email!')}
                  className="w-full mt-2 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
                >
                  Send 10% Coupon Now
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-indigo-400 font-bold">RECOMMENDATION #2</span>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">Smart Upsell</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  User purchased <strong>Mechanical Keyboard</strong>. High intent detected for gaming accessories. Recommend <strong>Pro Gaming Mouse</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-indigo-400 font-bold">RECOMMENDATION #3</span>
                  <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/30">Priority Escalate</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  7 High-Risk tickets flagged in <strong>Hyderabad Region</strong> due to logistics slowdown. Auto-assign Senior Specialist.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
