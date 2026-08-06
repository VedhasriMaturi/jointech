import React, { useState } from 'react';
import { 
  Zap, Check, Sliders, Sparkles, Send, Gift, ShoppingBag, 
  ShieldAlert, RefreshCw, ArrowRight, ShieldCheck 
} from 'lucide-react';

export const AutomationPage = () => {
  const [rules, setRules] = useState([
    { id: 'r1', title: 'Auto Refund under ₹500 / $50', desc: 'Instantly approve low-value refund requests without manual agent approval.', active: true },
    { id: 'r2', title: 'Escalate Angry Customers', desc: 'Flag chats with negative sentiment score > 80% to Priority Escalation Queue.', active: true },
    { id: 'r3', title: 'Auto Close after 5 Days', desc: 'Automatically mark resolved tickets inactive after 5 days of silence.', active: true },
    { id: 'r4', title: 'Assign Premium Customers', desc: 'Route LTV > $2,000 customers directly to Tier-3 Senior Specialists.', active: true },
  ]);

  const toggleRule = (id) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 mb-2">
            <Zap className="w-3.5 h-3.5" /> Enterprise Rules & AI Personalization
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Automation Center & Smart AI Actions
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure automated refund thresholds, sentiment escalation rules, and AI recommendations.
          </p>
        </div>
      </div>

      {/* Grid: Left Automation Rules & Right Smart AI Recommendations */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Section 9: Automation Center Toggle Rules */}
        <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                Active Automation Rules
              </h2>
              <p className="text-xs text-slate-400 font-mono">Toggle autonomous system policies</p>
            </div>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
              4 Active
            </span>
          </div>

          <div className="space-y-4">
            {rules.map((rule) => (
              <div
                key={rule.id}
                onClick={() => toggleRule(rule.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-4 ${
                  rule.active
                    ? 'bg-slate-950/90 border-indigo-500/40 shadow-lg shadow-indigo-500/5'
                    : 'bg-slate-950/40 border-slate-800 opacity-60'
                }`}
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    {rule.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{rule.desc}</p>
                </div>

                <div
                  className={`w-12 h-6 rounded-full p-1 transition-colors shrink-0 ${
                    rule.active ? 'bg-indigo-600' : 'bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      rule.active ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Smart AI Personalization Recommendations */}
        <div className="glass-panel p-6 rounded-3xl border-indigo-500/30 bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-950 space-y-6">
          <div className="flex items-center justify-between border-b border-indigo-500/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Smart AI Recommendations</h2>
                <p className="text-xs text-indigo-300/80 font-mono">Personalized retention & cross-sell triggers</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Card 1: 10% Coupon */}
            <div className="p-5 rounded-2xl bg-slate-950/90 border border-indigo-500/40 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-indigo-400 flex items-center gap-1.5">
                  <Gift className="w-4 h-4" /> RETENTION TRIGGER
                </span>
                <span className="text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded-full font-mono">
                  Sentiment Dropped
                </span>
              </div>
              <h4 className="font-bold text-white text-base">Recommend 10% Coupon</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Reason:</strong> Customer sentiment dropped over the last 2 conversations due to order delivery delay.
              </p>
              <button
                onClick={() => alert('10% Coupon code "LOYALTY10" dispatched to customer via SMS!')}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" /> Send 10% Coupon Now
              </button>
            </div>

            {/* Card 2: Upsell */}
            <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4" /> CROSS-SELL OPPORTUNITY
                </span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                  High Intent
                </span>
              </div>
              <h4 className="font-bold text-white text-base">Recommend Gaming Mouse</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Reason:</strong> Customer recently purchased a <strong>Mechanical RGB Keyboard</strong>. 94% affinity match for Pro Gaming Accessories.
              </p>
              <button
                onClick={() => alert('Gaming Mouse offer bundle sent to customer workspace!')}
                className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-purple-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Dispatch Upsell Offer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
