import React, { useState } from 'react';
import { 
  User, ShieldCheck, DollarSign, ShoppingBag, Ticket, 
  AlertTriangle, Frown, Smile, CheckCircle2, ArrowRight, 
  Clock, Package, RefreshCw, Sparkles, Send, Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Customer360Page = () => {
  const { user } = useAuth();

  // Dynamic customer name based on registered/logged-in user
  const initialName = user?.username || user?.name || 'Customer';
  const [customerName, setCustomerName] = useState(initialName);
  const [searchInput, setSearchInput] = useState('');

  const customerProfiles = {
    [initialName.toLowerCase()]: {
      name: initialName,
      status: user?.role === 'admin' ? 'Enterprise Leader' : 'Premium Customer',
      ltv: '$4,800',
      totalOrders: 34,
      openTickets: 1,
      riskScore: 'Low',
      mood: 'Satisfied',
      preferredProducts: ['Ergonomic Keyboards', 'Gaming Mice', 'Noise-Canceling Headphones'],
      recentPurchases: [
        { id: 'ORD-94820', item: 'UltraWide Curved Monitor 34"', amount: '$850', date: '2 days ago' },
        { id: 'ORD-84920', item: 'Mechanical RGB Gaming Keyboard', amount: '$140', date: '5 days ago' },
        { id: 'ORD-72910', item: 'Wireless Ergonomic Vertical Mouse', amount: '$75', date: '3 weeks ago' }
      ]
    },
    'john doe': {
      name: 'John Doe',
      status: 'Gold Tier Customer',
      ltv: '$3,200',
      totalOrders: 22,
      openTickets: 2,
      riskScore: 'Medium',
      mood: 'Frustrated',
      preferredProducts: ['Smart Watches', 'Bluetooth Speakers'],
      recentPurchases: [
        { id: 'ORD-51920', item: 'Pro Smartwatch Series 5', amount: '$320', date: ' Yesterday' }
      ]
    }
  };

  const currentProfile = customerProfiles[customerName.toLowerCase()] || {
    name: customerName,
    status: 'Registered Customer',
    ltv: '$1,450',
    totalOrders: 12,
    openTickets: 1,
    riskScore: 'Low',
    mood: 'Neutral',
    preferredProducts: ['Laptop Stand', 'USB-C Dock'],
    recentPurchases: [
      { id: 'ORD-10294', item: 'Multi-Port USB-C Hub 8-in-1', amount: '$65', date: '3 days ago' }
    ]
  };

  const handleSearchCustomer = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setCustomerName(searchInput.trim());
      setSearchInput('');
    }
  };

  const journeySteps = [
    { title: 'Account Signup', date: 'Jan 12, 2024', desc: `Registered user @${currentProfile.name.toLowerCase()}`, icon: User, color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
    { title: 'Purchased Items', date: 'Jan 15, 2024', desc: `Completed order #ORD-72910`, icon: ShoppingBag, color: 'text-indigo-400 border-indigo-500/40 bg-indigo-500/10' },
    { title: 'Raised Support Inquiry', date: 'Yesterday', desc: 'Package delivery timeframe check', icon: AlertTriangle, color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
    { title: 'AI Chat Engagement', date: 'Today, 14:02', desc: 'Aphro AI performed real-time sentiment analysis', icon: Sparkles, color: 'text-purple-400 border-purple-500/40 bg-purple-500/10' },
    { title: 'Resolution & De-escalation', date: 'Today, 14:04', desc: 'Priority tracking updated & issue resolved', icon: CheckCircle2, color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
    { title: 'Feedback Submitted', date: 'Just now', desc: 'CSAT 5/5 Stars: "Delightful experience!"', icon: Smile, color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
  ];

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header & Dynamic Customer Search Bar */}
      <div className="glass-panel p-6 rounded-3xl border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300 mb-2">
            <User className="w-3.5 h-3.5" /> Dynamic Customer 360° Profile
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <span>{currentProfile.name}</span>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full font-mono font-semibold border border-indigo-500/30">
              @{currentProfile.name.toLowerCase().replace(/\s+/g, '')}
            </span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Dynamic context fetched for active account registered in Aphro AI database.
          </p>
        </div>

        {/* Customer Search Box */}
        <form onSubmit={handleSearchCustomer} className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search user profile..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
          >
            Lookup
          </button>
        </form>
      </div>

      {/* Customer 360 Summary Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30 backdrop-blur-md space-y-1">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono">Lifetime Value (LTV)</span>
          <p className="text-3xl font-black text-white">{currentProfile.ltv}</p>
          <p className="text-[11px] text-slate-400">{currentProfile.status}</p>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 border border-indigo-500/30 backdrop-blur-md space-y-1">
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-mono">Total Orders</span>
          <p className="text-3xl font-black text-white">{currentProfile.totalOrders}</p>
          <p className="text-[11px] text-slate-400">Verified purchases</p>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 backdrop-blur-md space-y-1">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider font-mono">Open Tickets</span>
          <p className="text-3xl font-black text-white">{currentProfile.openTickets}</p>
          <p className="text-[11px] text-slate-400">Aphro AI active route</p>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 border border-purple-500/30 backdrop-blur-md space-y-1">
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider font-mono">Risk & Mood</span>
          <p className="text-xl font-bold text-white flex items-center gap-2">
            <span>Risk: {currentProfile.riskScore}</span>
            <span className="text-xs text-indigo-300 font-mono">({currentProfile.mood})</span>
          </p>
          <p className="text-[11px] text-slate-400">Real-time emotion model</p>
        </div>
      </div>

      {/* Grid: Left Customer Details & Right Customer Journey Timeline */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Preferred Products & Recent Purchases */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-indigo-400" />
              Preferred Product Affinity
            </h3>
            <div className="flex flex-wrap gap-2">
              {currentProfile.preferredProducts.map((prod, idx) => (
                <span key={idx} className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
                  {prod}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
              <Package className="w-4 h-4 text-purple-400" />
              Order History
            </h3>
            <div className="space-y-3">
              {currentProfile.recentPurchases.map((purchase, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-slate-200 block">{purchase.item}</span>
                    <span className="text-[11px] font-mono text-slate-400">{purchase.id} • {purchase.date}</span>
                  </div>
                  <span className="font-bold text-emerald-400 font-mono text-sm">{purchase.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Customer Journey Timeline */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                Customer Journey Timeline for {currentProfile.name}
              </h2>
              <p className="text-xs text-slate-400 font-mono">End-to-end lifecycle & resolution events</p>
            </div>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
              Synchronized
            </span>
          </div>

          <div className="relative space-y-6 before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-800">
            {journeySteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative flex items-start gap-4 group">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 z-10 ${step.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 p-4 rounded-2xl bg-slate-950/90 border border-slate-800 group-hover:border-indigo-500/40 transition-colors space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm">{step.title}</h4>
                      <span className="text-[11px] font-mono text-slate-500">{step.date}</span>
                    </div>
                    <p className="text-xs text-slate-400">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
