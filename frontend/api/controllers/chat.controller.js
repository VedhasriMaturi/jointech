import { GeminiService } from '../services/gemini.service.js';
import { supabase } from '../config/supabase.js';

// In-memory fallback session & message store
const memorySessions = [];
const memoryMessages = [];

export const processChatMessage = async (req, res, next) => {
  try {
    const { message, sessionId, history = [] } = req.body;
    const userProfile = req.user || { name: 'Customer', role: 'customer' };

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, message: 'Message text is required' });
    }

    let activeSessionId = sessionId;

    // Ensure session exists
    if (!activeSessionId) {
      if (supabase) {
        const { data: newSession, error: sessErr } = await supabase
          .from('chat_sessions')
          .insert([{ user_id: req.user?.id || null, status: 'active' }])
          .select('id')
          .single();

        if (!sessErr && newSession) {
          activeSessionId = newSession.id;
        }
      }
      if (!activeSessionId) {
        activeSessionId = 'sess-' + Date.now();
        memorySessions.push({
          id: activeSessionId,
          user_id: req.user?.id || 'demo-user',
          status: 'active',
          created_at: new Date().toISOString()
        });
      }
    }

    // Generate response using Gemini Service
    const aiResult = await GeminiService.generateChatResponse(message, history, userProfile);

    // User message sentiment
    const userSentiment = GeminiService.detectSentimentFallback(message);

    // Save User message & AI message
    if (supabase) {
      await supabase.from('chat_messages').insert([
        {
          session_id: activeSessionId,
          sender: 'user',
          message: message,
          sentiment: userSentiment
        },
        {
          session_id: activeSessionId,
          sender: 'ai',
          message: aiResult.response,
          sentiment: aiResult.sentiment
        }
      ]);
    } else {
      memoryMessages.push({
        id: 'msg-' + Date.now(),
        session_id: activeSessionId,
        sender: 'user',
        message,
        sentiment: userSentiment,
        created_at: new Date().toISOString()
      });
      memoryMessages.push({
        id: 'msg-' + (Date.now() + 1),
        session_id: activeSessionId,
        sender: 'ai',
        message: aiResult.response,
        sentiment: aiResult.sentiment,
        created_at: new Date().toISOString()
      });
    }

    return res.json({
      success: true,
      sessionId: activeSessionId,
      userSentiment: userSentiment,
      aiResponse: {
        message: aiResult.response,
        sentiment: aiResult.sentiment,
        suggestedActions: aiResult.suggestedActions || ['View Order Status', 'Speak to Specialist'],
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getChatHistory = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    if (supabase) {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });

      if (!error && data) {
        return res.json({ success: true, messages: data });
      }
    }

    const filtered = memoryMessages.filter(m => m.session_id === sessionId);
    return res.json({ success: true, messages: filtered });
  } catch (error) {
    next(error);
  }
};
