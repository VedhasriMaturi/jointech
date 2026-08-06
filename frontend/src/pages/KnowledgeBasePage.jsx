import React, { useState } from 'react';
import { Search, BookOpen, ShieldCheck, ArrowRight, Sparkles, CheckCircle2, FileText } from 'lucide-react';

export const KnowledgeBasePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const articles = [
    {
      id: 'kb-1',
      title: 'Refund Policy & Automatic Processing Rules',
      category: 'Refund Policy',
      summary: 'Refunds under ₹500 or $50 are auto-approved instantly via AI verification. Higher amounts require order return inspection within 14 days.',
      tags: ['Refund', 'Policy', 'Auto-Approve'],
      views: '12,480'
    },
    {
      id: 'kb-2',
      title: 'Shipping FAQ & Delivery Timeline Expectations',
      category: 'Shipping FAQ',
      summary: 'Express Shipping delivers within 24-48 hours. Standard shipping takes 3-5 business days. Real-time tracking is updated every 30 minutes.',
      tags: ['Shipping', 'Delivery', 'Tracking'],
      views: '9,340'
    },
    {
      id: 'kb-3',
      title: 'Hardware Warranty & Device Replacement Terms',
      category: 'Warranty',
      summary: 'All electronics include 1-Year Comprehensive Warranty covering manufacturing defects, battery health, and mechanical key switches.',
      tags: ['Warranty', 'Hardware', 'Replacement'],
      views: '6,210'
    },
    {
      id: 'kb-4',
      title: 'Return Process & Prepaid Pickup Logistics',
      category: 'Return Process',
      summary: 'Initiate returns in 1 click. Our courier partner picks up items from your doorstep within 24 hours of return authorization.',
      tags: ['Returns', 'Pickups', 'Logistics'],
      views: '8,150'
    },
    {
      id: 'kb-5',
      title: 'Payment Issues & Double-Debit Resolution',
      category: 'Payment Issues',
      summary: 'In case of payment timeouts or accidental double charges, funds are auto-reversed back to the original source within 24 hours.',
      tags: ['Payment', 'Billing', 'Refund'],
      views: '11,020'
    }
  ];

  const categories = ['All', 'Refund Policy', 'Shipping FAQ', 'Warranty', 'Return Process', 'Payment Issues'];

  const filteredArticles = articles.filter(art => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header with Search */}
      <div className="glass-panel p-8 rounded-3xl border-slate-800 space-y-6 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-indigo-300">
          <Sparkles className="w-3.5 h-3.5" /> AI Indexer Connected
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Knowledge Base & RAG Index
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto">
          Aphro AI queries this knowledge base before generating responses to ensure 100% policy compliance.
        </p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search policies, shipping FAQs, warranties..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-950/90 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors shadow-2xl"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            className="glass-panel p-6 rounded-3xl border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-[11px] font-mono text-indigo-300 font-semibold">
                  {art.category}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{art.views} views</span>
              </div>

              <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                {art.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {art.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <div className="flex gap-1.5">
                {art.tags.map((t, idx) => (
                  <span key={idx} className="text-[10px] text-slate-500 font-mono">#{t}</span>
                ))}
              </div>
              <span className="text-indigo-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Policy <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
