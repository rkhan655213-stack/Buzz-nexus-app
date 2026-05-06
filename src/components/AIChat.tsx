/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Zap, Trash2, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'Hey! I\'m your Buzz AI assistant. Want to generate an image, write a post, or just chat?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error('API Key missing');

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages, userMsg].map(m => ({ 
          role: m.role === 'user' ? 'user' : 'model', 
          parts: [{ text: m.text }] 
        })),
        config: {
          systemInstruction: 'You are the Buzz AI assistant, integrated into the Buzz social super-app. You are helpful, witty, and trend-aware. Keep responses concise and engaging for a social media user.'
        }
      });

      const aiText = response.text || "I'm buzzing right now, try again in a bit!";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', text: "Something went wrong. Make sure my brain (API Key) is connected!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-background pt-16 relative z-10">
      {/* AI Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-b-[32px]">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 bg-indigo-500/20 blur-lg rounded-xl" />
          <div className="relative w-full h-full bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/10">
            <Zap size={20} className="fill-white text-white drop-shadow-sm" />
          </div>
        </div>
        <div>
          <h2 className="font-bold text-sm tracking-tight">Nexus AI Intelligence</h2>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Neural Link Active</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 space-y-8 no-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] px-5 py-4 rounded-[24px] text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white font-medium rounded-tr-none shadow-indigo-600/10' 
                    : 'bg-white/5 text-white/90 rounded-tl-none border border-white/10 backdrop-blur-sm'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 px-5 py-4 rounded-[24px] rounded-tl-none flex items-center gap-3">
              <Loader2 size={16} className="animate-spin text-indigo-400" />
              <span className="text-xs text-white/30 font-bold uppercase tracking-widest">Processing...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-transparent pb-32">
        <div className="bg-white/5 backdrop-blur-md rounded-[24px] p-2 flex items-center gap-2 border border-white/10 shadow-2xl focus-within:border-indigo-500/50 transition-all">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI or Start a Pulse..."
            className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm text-white placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 bg-indigo-600 text-white rounded-[18px] flex items-center justify-center hover:bg-indigo-500 transition-all disabled:opacity-30 disabled:grayscale shadow-lg shadow-indigo-600/30"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-white/20 mt-4 text-center uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
          <Sparkles size={12} className="text-indigo-400" /> Nexus Core v3.0
        </p>
      </div>
    </div>
  );
}
