import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Sparkles, Lock, User, ArrowRight, AlertCircle, ShieldCheck, 
  Zap, CheckCircle2, UserPlus, LogIn 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  
  // Login Form State
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form State
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('customer');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', { 
        username: loginUsername, 
        password: loginPassword 
      });

      if (response.data.success) {
        loginUser(response.data.user, response.data.token);
        if (response.data.user.role === 'admin') {
          navigate('/analytics');
        } else {
          navigate('/chat');
        }
      }
    } catch (err) {
      console.error('Login Error:', err);
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/register', { 
        username: regUsername, 
        password: regPassword,
        role: regRole 
      });

      if (response.data.success) {
        loginUser(response.data.user, response.data.token);
        if (response.data.user.role === 'admin') {
          navigate('/analytics');
        } else {
          navigate('/chat');
        }
      }
    } catch (err) {
      console.error('Registration Error:', err);
      setError(err.response?.data?.message || 'Registration failed. Try a different username.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    setActiveTab('login');
    if (role === 'admin') {
      setLoginUsername('admin');
      setLoginPassword('password123');
    } else {
      setLoginUsername('customer');
      setLoginPassword('password123');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 relative overflow-hidden bg-grid-pattern">
      {/* Dynamic Background Glowing Spheres & Ambient Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-indigo-600/25 via-purple-600/15 to-emerald-500/10 blur-3xl pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-float-slow" style={{ animationDelay: '3.5s' }} />

      {/* Main Container Card with Dynamic Border Glow */}
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl space-y-6 relative border-indigo-500/30 shadow-2xl animated-border-card transition-all duration-500">
        
        {/* Animated Header Logo Icon */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-indigo-600/30 via-purple-600/30 to-emerald-500/30 border border-indigo-500/40 text-indigo-300 mb-1 shadow-xl shadow-indigo-500/20 animate-float-slow">
            <Sparkles className="w-7 h-7 text-indigo-400 animate-pulse" />
          </div>
          <h2 className="text-3xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
            Aphro AI Platform
          </h2>
          <p className="text-xs text-slate-400 font-mono">Real-Time Customer Sentiment & Intelligence</p>
        </div>

        {/* Dynamic Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setActiveTab('login'); setError(''); }}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'login'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('register'); setError(''); }}
            className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'register'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Register
          </button>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2 animate-bounce">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* SIGN IN FORM */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-mono">
                Username
              </label>
              <div className="relative group">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 group-focus-within:text-indigo-400 transition-colors" />
                <input
                  type="text"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="admin or customer"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-mono">
                Password
              </label>
              <div className="relative group">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 group-focus-within:text-indigo-400 transition-colors" />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 group hover:scale-[1.01]"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-indigo-200" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Workspace</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* REGISTER FORM */
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-mono">
                Desired Username
              </label>
              <div className="relative group">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="text"
                  required
                  value={regUsername}
                  onChange={(e) => setRegUsername(e.target.value)}
                  placeholder="Choose username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-mono">
                Create Password
              </label>
              <div className="relative group">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all shadow-inner"
                />
              </div>
              {regPassword.length > 0 && (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full transition-all ${
                        regPassword.length >= 8 ? 'bg-emerald-500 w-full' : regPassword.length >= 4 ? 'bg-amber-500 w-2/3' : 'bg-rose-500 w-1/3'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {regPassword.length >= 8 ? 'Strong' : regPassword.length >= 4 ? 'Medium' : 'Weak'}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-mono">
                Select Platform Role
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRegRole('customer')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    regRole === 'customer'
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Customer User
                </button>
                <button
                  type="button"
                  onClick={() => setRegRole('admin')}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    regRole === 'admin'
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Admin Leader
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 group hover:scale-[1.01]"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-purple-200" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Interactive One-Click Instant Demo Fill Bar */}
        <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
          <p className="text-[11px] text-center font-mono text-slate-400 flex items-center justify-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Instant One-Click Sign In:
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => fillDemo('customer')}
              className="flex-1 py-2 px-3 text-xs rounded-xl bg-slate-950/90 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all font-mono hover:scale-[1.02] flex items-center justify-center gap-1.5"
            >
              <span>Demo Customer</span>
            </button>
            <button
              onClick={() => fillDemo('admin')}
              className="flex-1 py-2 px-3 text-xs rounded-xl bg-slate-950/90 border border-indigo-500/30 hover:border-indigo-500 text-indigo-300 hover:text-white transition-all font-mono hover:scale-[1.02] flex items-center justify-center gap-1.5"
            >
              <span>Demo Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
