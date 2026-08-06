import React, { useState, useEffect } from 'react';
import { Bot, User, Smile, Meh, Frown, CheckCircle2, ArrowRight } from 'lucide-react';

export const ChatBubble = ({ message, sender, sentiment, suggestedActions, timestamp, onActionClick }) => {
  const isAI = sender === 'ai';

  // Typing effect for AI messages
  const [displayedText, setDisplayedText] = useState(isAI ? '' : message);

  useEffect(() => {
    if (!isAI) {
      setDisplayedText(message);
      return;
    }

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= message.length) {
        setDisplayedText(message.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [message, isAI]);

  const renderSentimentBadge = () => {
    if (!sentiment) return null;

    if (sentiment === 'positive') {
      return (
        <span className="sentiment-badge-positive" title="Detected Sentiment: Positive">
          <Smile className="w-3 h-3" /> Positive
        </span>
      );
    }
    if (sentiment === 'negative') {
      return (
        <span className="sentiment-badge-negative" title="Detected Sentiment: Negative / Escalated">
          <Frown className="w-3 h-3" /> Negative
        </span>
      );
    }
    return (
      <span className="sentiment-badge-neutral" title="Detected Sentiment: Neutral">
        <Meh className="w-3 h-3" /> Neutral
      </span>
    );
  };

  return (
    <div className={`flex gap-3.5 ${isAI ? 'justify-start' : 'justify-end'} my-4 group`}>
      {isAI && (
        <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 shadow-lg shadow-indigo-500/10">
          <Bot className="w-5 h-5" />
        </div>
      )}

      <div className={`max-w-xl space-y-2 ${isAI ? 'items-start' : 'items-end'}`}>
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs font-semibold text-slate-400">
            {isAI ? 'Aphro AI Agent' : 'You'}
          </span>
          {renderSentimentBadge()}
          <span className="text-[10px] text-slate-500 font-mono">
            {timestamp ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
          </span>
        </div>

        <div
          className={`p-4 rounded-2xl text-sm leading-relaxed ${
            isAI
              ? 'bg-slate-900/90 text-slate-100 border border-slate-800 rounded-tl-sm shadow-xl'
              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-sm shadow-lg shadow-indigo-600/20'
          }`}
        >
          {displayedText}
          {isAI && displayedText.length < message.length && (
            <span className="inline-block w-1.5 h-4 ml-1 bg-indigo-400 animate-pulse align-middle" />
          )}
        </div>

        {/* Quick Action Suggestion Chips for AI messages */}
        {isAI && suggestedActions && suggestedActions.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {suggestedActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => onActionClick && onActionClick(action)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-indigo-500/30 hover:border-indigo-400 text-xs font-medium text-indigo-300 hover:text-white transition-all shadow-sm group/btn"
              >
                <span>{action}</span>
                <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        )}
      </div>

      {!isAI && (
        <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
          <User className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};
