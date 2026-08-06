import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const StatCard = ({ title, value, change, isPositiveTrend, icon: Icon, subtitle, color = 'indigo' }) => {
  const colorMap = {
    indigo: 'from-indigo-500/10 via-slate-900/60 to-slate-900 border-indigo-500/20 text-indigo-400',
    emerald: 'from-emerald-500/10 via-slate-900/60 to-slate-900 border-emerald-500/20 text-emerald-400',
    amber: 'from-amber-500/10 via-slate-900/60 to-slate-900 border-amber-500/20 text-amber-400',
    rose: 'from-rose-500/10 via-slate-900/60 to-slate-900 border-rose-500/20 text-rose-400',
  };

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br border backdrop-blur-md transition-all hover:scale-[1.01] ${colorMap[color] || colorMap.indigo}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
          {title}
        </span>
        {Icon && (
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold text-white tracking-tight">
          {value}
        </span>
        {change && (
          <span
            className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
              isPositiveTrend
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
            }`}
          >
            {isPositiveTrend ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
            {change}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-2 text-xs text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
};
