import React from 'react';
import { FileText, Download, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export const ReportsPage = () => {
  const reportsList = [
    { title: 'Weekly Support Overview', desc: 'Aggregated weekly ticket volume, CSAT ratings, and resolution benchmarks.', type: 'Weekly Report' },
    { title: 'Monthly Executive Summary', desc: 'Comprehensive monthly support performance, staffing metrics, and retention impact.', type: 'Monthly Report' },
    { title: 'Customer Satisfaction (CSAT)', desc: 'Post-chat satisfaction scores, sentiment distribution, and de-escalation logs.', type: 'CSAT Report' },
    { title: 'AI Accuracy & Intent Audit', desc: 'Model precision metrics for Gemini 1.5 Flash sentiment tagging and RAG retrieval.', type: 'AI Accuracy' },
    { title: 'Revenue & Churn Impact Report', desc: 'Financial value saved via automated refunds, coupon retention, and prevented cart abandonments.', type: 'Revenue Impact' },
  ];

  const handleExport = (reportTitle, format) => {
    alert(`Exporting "${reportTitle}" as ${format.toUpperCase()} file... Download will start automatically.`);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400 mb-2">
            <FileText className="w-3.5 h-3.5" /> Executive Reporting Engine
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Reports & Export Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Export weekly, monthly, CSAT, AI accuracy, and revenue impact reports in PDF or CSV formats.
          </p>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportsList.map((report, idx) => (
          <div
            key={idx}
            className="glass-panel p-6 rounded-3xl border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono font-semibold text-indigo-300">
                  {report.type}
                </span>
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{report.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{report.desc}</p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
              <button
                onClick={() => handleExport(report.title, 'pdf')}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export PDF
              </button>
              <button
                onClick={() => handleExport(report.title, 'csv')}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
