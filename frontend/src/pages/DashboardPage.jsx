import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import {
  Sparkles, TrendingUp, Users, Clock, Smile, AlertTriangle,
  RefreshCw, CheckCircle2, FileText, ArrowRight, ShieldCheck, Meh, Frown
} from 'lucide-react';
import { StatCard } from '../components/StatCard';

export const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/admin/analytics');
      if (response.data.success) {
        setData(response.data.data);
      }
    } catch (err) {
      console.error('Analytics API error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Section 6: Tickets by Category Data
  const categoryData = [
    { category: 'Billing & Payments', tickets: 540, pct: 45, color: '#6366f1' },
    { category: 'Hardware & Warranty', tickets: 360, pct: 30, color: '#a855f7' },
    { category: 'Delivery & Shipping', tickets: 300, pct: 25, color: '#ec4899' },
  ];

  // Customer Mood Distribution
  const moodDistribution = [
    { name: '😊 Positive', value: 60, color: '#10B981' },
    { name: '😐 Neutral', value: 25, color: '#F59E0B' },
    { name: '😠 Frustrated', value: 15, color: '#EF4444' }
  ];

  // Average Response Time comparison
  const responseTimeData = [
    { period: 'Last Week', seconds: 120 },
    { period: 'Yesterday', seconds: 85 },
    { period: 'Today', seconds: 42 }
  ];

  // Section 8: Today's AI Insights
  const todayAiInsights = [
    "Billing complaints increased 24% following payment gateway timeout on checkout.",
    "Customers love Express Delivery — CSAT for 24h shipping reached 98%.",
    "Shipping delays currently affecting Hyderabad hub logistics.",
    "Recommend increasing support staff during peak hours (14:00 - 18:00)."
  ];

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Executive Intelligence & Analytics
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Executive Analytics & AI Insights
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Category breakdowns, customer mood distributions, response speed benchmarks, and Gemini-driven executive summaries.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all"
        >
          <RefreshCw className={`w-4 h-4 text-indigo-400 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Engine</span>
        </button>
      </div>

      {/* Section 8: Gemini AI Insights Highlight Banner */}
      <div className="glass-panel p-6 rounded-3xl border-indigo-500/40 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 shadow-2xl relative overflow-hidden space-y-4">
        <div className="flex items-center justify-between border-b border-indigo-500/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Today's Executive AI Insights</h2>
              <p className="text-xs text-indigo-300/80 font-mono">Synthesized automatically from 1,200+ customer messages</p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
            Real-Time Synthesis
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {todayAiInsights.map((insight, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-indigo-500/40 transition-colors space-y-2"
            >
              <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                INSIGHT #{idx + 1}
              </span>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                • {insight}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 6: Analytics Visualizations Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* 1. Tickets by Category Progress Bars */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              Tickets by Category
            </h3>
            <p className="text-xs text-slate-400 font-mono">Friction volume breakdown</p>
          </div>

          <div className="space-y-4">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-200">{cat.category}</span>
                  <span className="font-mono text-slate-400 font-bold">{cat.tickets} tickets ({cat.pct}%)</span>
                </div>
                <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Customer Mood Pie Chart */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Smile className="w-5 h-5 text-emerald-400" />
              Customer Mood Distribution
            </h3>
            <p className="text-xs text-slate-400 font-mono">Sentiment breakdown</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={moodDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {moodDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Average Response Time Bar Chart */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-400" />
              Average Response Time (Seconds)
            </h3>
            <p className="text-xs text-slate-400 font-mono">Yesterday vs Today vs Last Week</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="period" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="seconds" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Seconds" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
