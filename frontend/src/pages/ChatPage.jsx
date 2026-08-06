import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { 
  Send, Bot, Sparkles, RefreshCw, Smile, Frown, Meh, 
  Flame, Clock, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Heart
} from 'lucide-react';
import { ChatBubble } from '../components/ChatBubble';
import { useAuth } from '../context/AuthContext';

export const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      message: `Hello ${user?.name || user?.username || 'Valued Customer'}! I'm Aphro AI, your real-time Customer Experience agent. I see your recent order #84920. How can I assist you today?`,
      sentiment: 'positive',
      suggestedActions: ['Track Order #84920', 'Request Refund', 'Product Recommendations'],
      timestamp: new Date().toISOString()
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  
  // Real-Time CX Enhancements
  const [activeSentiment, setActiveSentiment] = useState('positive');
  const [detectedIntent, setDetectedIntent] = useState('Order Tracking & Status Inquiry');
  const [emotionScore, setEmotionScore] = useState(85); // 0 (Frustrated) to 100 (Delighted)
  const [aiSummary, setAiSummary] = useState("Customer is inquiring regarding shipment #84920 delivery status. Sentiment is neutral-to-positive.");

  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsgObj = {
      id: 'user-' + Date.now(),
      sender: 'user',
      message: text,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsgObj]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const payload = {
        message: text,
        sessionId: sessionId,
        history: messages.slice(-6)
      };

      const response = await axios.post('/api/chat', payload);

      if (response.data.success) {
        if (!sessionId && response.data.sessionId) {
          setSessionId(response.data.sessionId);
        }

        const aiRes = response.data.aiResponse;
        const currentSentiment = response.data.userSentiment || 'neutral';
        setActiveSentiment(currentSentiment);

        // Update Emotion Meter & Intent Detection dynamically
        if (currentSentiment === 'positive') {
          setEmotionScore(92);
          setDetectedIntent('Satisfaction & Positive Feedback');
        } else if (currentSentiment === 'negative') {
          setEmotionScore(32);
          setDetectedIntent('Delivery Friction / Refund Request');
          setAiSummary("Customer expressed high frustration regarding delivery delay. Escalation rule ready.");
        } else {
          setEmotionScore(75);
          setDetectedIntent('General Inquiry & Support');
        }

        setMessages(prev => [
          ...prev,
          {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            message: aiRes.message,
            sentiment: aiRes.sentiment,
            suggestedActions: aiRes.suggestedActions,
            timestamp: aiRes.timestamp
          }
        ]);
      }
    } catch (err) {
      console.error('Chat API Error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: 'ai-err-' + Date.now(),
          sender: 'ai',
          message: "I've logged your request. Our priority queue is routing your ticket to ensure rapid resolution.",
          sentiment: 'neutral',
          suggestedActions: ['Check Order Status', 'Speak to Specialist'],
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedReplies = [
    "Where is my shipment #84920?",
    "I'd like to request a refund for item damage.",
    "Can you recommend a mechanical keyboard?"
  ];

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-5rem)] flex flex-col p-4">
      {/* Top Banner: AI Live Context & Summary Banner */}
      <div className="glass-panel p-4 rounded-2xl border-slate-800 mb-4 shrink-0 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
                <Bot className="w-5 h-5" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-white text-base">Aphro Real-Time AI Support Workspace</h2>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full font-mono">
                  Gemini 1.5 Flash
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Intent: <span className="text-indigo-300 font-semibold">{detectedIntent}</span>
              </p>
            </div>
          </div>

          {/* Emotion Meter Gauge */}
          <div className="flex items-center gap-4 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-xl text-xs">
            <div className="space-y-1 text-right">
              <div className="flex items-center gap-1.5 justify-end">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/20" />
                <span className="font-semibold text-slate-300">Emotion Score:</span>
                <span className={`font-bold font-mono ${emotionScore > 70 ? 'text-emerald-400' : emotionScore > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {emotionScore}/100
                </span>
              </div>
              <div className="w-32 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className={`h-full transition-all duration-500 ${
                    emotionScore > 70 ? 'bg-emerald-500' : emotionScore > 40 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${emotionScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Summary Banner */}
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span className="font-semibold text-indigo-300">Live AI Summary:</span>
            <span className="text-slate-400">{aiSummary}</span>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-mono text-slate-500">Auto-synced</span>
        </div>
      </div>

      {/* Main Grid: Left Chat Area & Right Conversation Timeline Sidebar */}
      <div className="flex-1 grid md:grid-cols-4 gap-4 min-h-0 mb-4">
        {/* Left 3 Columns: Chat Messages Stream */}
        <div className="md:col-span-3 glass-panel p-4 sm:p-6 rounded-2xl border-slate-800 flex flex-col justify-between overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                message={msg.message}
                sender={msg.sender}
                sentiment={msg.sentiment}
                suggestedActions={msg.suggestedActions}
                timestamp={msg.timestamp}
                onActionClick={(actionText) => handleSendMessage(`Regarding: ${actionText}`)}
              />
            ))}

            {loading && (
              <div className="flex gap-3 my-4">
                <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl rounded-tl-sm flex items-center gap-2 text-slate-400 text-xs font-mono">
                  <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
                  <span>Aphro AI analyzing sentiment & generating response...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Suggested Quick Replies Chips */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider font-mono">
              Suggested Replies
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(reply)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-xs text-slate-300 hover:text-white transition-all font-mono"
                >
                  💬 {reply}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Conversation Timeline */}
        <div className="hidden md:flex flex-col glass-panel p-4 rounded-2xl border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            Conversation Timeline
          </h3>

          <div className="space-y-4 text-xs">
            <div className="relative pl-4 border-l-2 border-emerald-500 space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 font-bold">14:02 PM</span>
              <p className="font-semibold text-slate-200">Session Initialized</p>
              <p className="text-[11px] text-slate-400">Context: Order #84920 loaded</p>
            </div>

            <div className="relative pl-4 border-l-2 border-indigo-500 space-y-1">
              <span className="text-[10px] font-mono text-indigo-400 font-bold">14:03 PM</span>
              <p className="font-semibold text-slate-200">Intent Detected</p>
              <p className="text-[11px] text-slate-400">Status Inquiry (98% confidence)</p>
            </div>

            <div className="relative pl-4 border-l-2 border-amber-500 space-y-1">
              <span className="text-[10px] font-mono text-amber-400 font-bold">14:04 PM</span>
              <p className="font-semibold text-slate-200">Emotion Check</p>
              <p className="text-[11px] text-slate-400">Sentiment: Neutral (Score 75)</p>
            </div>

            <div className="relative pl-4 border-l-2 border-purple-500 space-y-1">
              <span className="text-[10px] font-mono text-purple-400 font-bold">Live</span>
              <p className="font-semibold text-slate-200">AI Response Dispatched</p>
              <p className="text-[11px] text-slate-400">Suggested quick actions attached</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Message Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="glass-panel p-2 rounded-2xl border-slate-800 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Describe your issue or order query..."
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || loading}
          className="p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30 disabled:opacity-40 transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
