import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { askBuzz } from '../lib/gemini';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  text: string;
  isAi: boolean;
  timestamp: Date;
}

export const AIView = () => {
  const [messages, setMessages] = useState<Message[]>([]);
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

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isAi: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await askBuzz(input);
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText || "I couldn't hear you over the buzz!",
      isAi: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const suggestions = [
    "Write a viral post about Buzz",
    "How do I use the Shorts feature?",
    "Tell me a joke about social media",
    "Plan a productive day"
  ];

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="p-4 pt-12 flex items-center gap-3 border-b border-white/5 glass">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-black shadow-[0_0_15px_rgba(223,255,0,0.3)]">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Buzz Assistant</h1>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-primary/80 uppercase tracking-widest font-black">Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar"
      >
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6"
            >
              <Sparkles className="w-10 h-10 text-primary" />
            </motion.div>
            <h2 className="text-xl font-black mb-2 italic">YO! READY TO BUZZ?</h2>
            <p className="text-xs text-white/50 mb-8 max-w-[200px]">
              I'm your AI sidekick. Ask me to write posts, explain features, or just hang out.
            </p>
            <div className="grid grid-cols-1 gap-2 w-full max-w-xs">
              {suggestions.map((s) => (
                <button 
                  key={s}
                  onClick={() => setInput(s)}
                  className="p-3 rounded-xl border border-white/5 bg-surface/40 text-[10px] text-left hover:bg-surface transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "max-w-[85%] p-3 rounded-2xl text-sm",
                m.isAi 
                  ? "bg-surface border border-white/5 rounded-tl-none mr-auto" 
                  : "bg-primary text-black font-medium ml-auto rounded-tr-none shadow-[0_4px_15px_rgba(223,255,0,0.15)]"
              )}
            >
              {m.text}
            </motion.div>
          ))
        )}
        {isLoading && (
          <div className="bg-surface border border-white/5 p-3 rounded-2xl rounded-tl-none mr-auto max-w-[85%] flex gap-1">
            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 pb-28">
        <div className="flex items-center gap-2 p-1.5 bg-surface border border-white/10 rounded-2xl shadow-xl focus-within:border-primary/50 transition-colors">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            type="text" 
            placeholder="Talk to the Buzz Assistant..." 
            className="flex-grow bg-transparent px-4 py-3 outline-none text-sm placeholder:text-white/20"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 bg-primary rounded-xl text-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
