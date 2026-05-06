import React, { useState } from 'react';
import { MessageCircle, PlusSquare, Search, Send, ArrowLeft, Phone, Video, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatarSeed: string;
}

const CHATS: Chat[] = [
  { id: '1', name: 'Vibe Hunter', lastMessage: 'Yo! You see that viral post?', time: '10:45 AM', unread: 2, avatarSeed: 'vibe' },
  { id: '2', name: 'Digital Nomad', lastMessage: 'Let\'s link up later.', time: '09:12 AM', unread: 0, avatarSeed: 'nomad' },
  { id: '3', name: 'Tech Queen', lastMessage: 'Buzz is fire! 🔥', time: 'Yesterday', unread: 0, avatarSeed: 'queen' },
];

export const ChatView = () => {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{id: string, text: string, sent: boolean}[]>([]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), text: input, sent: true }]);
    setInput('');
    
    // Auto-reply mock
    setTimeout(() => {
      setMessages(prev => [...prev, { id: (Date.now()+1).toString(), text: "Bzzzt! That's cool.", sent: false }]);
    }, 1000);
  };

  if (selectedChat) {
    return (
      <div className="flex flex-col h-screen bg-background">
        {/* Chat Header */}
        <div className="p-4 pt-12 flex items-center justify-between border-b border-white/5 glass">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedChat(null)} className="p-1">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 rounded-full bg-white/10 overflow-hidden">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedChat.avatarSeed}`} alt="avatar" />
            </div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-tight">{selectedChat.name}</h2>
              <span className="text-[10px] text-green-500 font-bold tracking-widest uppercase">Active Now</span>
            </div>
          </div>
          <div className="flex gap-4 text-white/60">
            <Phone className="w-5 h-5" />
            <Video className="w-5 h-5" />
            <Info className="w-5 h-5" />
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar">
          <div className="flex justify-center my-8">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Today</span>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="bg-surface p-3 rounded-2xl rounded-tl-none mr-auto max-w-[80%] text-sm">
              Hey! Did you try the new Buzz Assistant yet? It's crazy good.
            </div>
            
            {messages.map((m) => (
              <div 
                key={m.id} 
                className={cn(
                  "p-3 rounded-2xl text-sm max-w-[80%]",
                  m.sent 
                    ? "bg-primary text-black font-semibold ml-auto rounded-tr-none shadow-[0_4px_10px_rgba(223,255,0,0.1)]" 
                    : "bg-surface border border-white/5 mr-auto rounded-tl-none"
                )}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-4 pb-28">
           <div className="flex items-center gap-2 p-1 bg-surface border border-white/5 rounded-2xl h-14">
             <button className="p-3 text-white/40"><PlusSquare className="w-5 h-5" /></button>
             <input 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
               className="flex-grow bg-transparent outline-none text-sm px-2"
               placeholder="Write a message..."
             />
             <button 
               onClick={sendMessage}
               className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-lg"
             >
               <Send className="w-5 h-5" />
             </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="p-4 pt-12 flex justify-between items-center border-b border-white/5 glass">
        <h1 className="text-2xl font-black italic tracking-tighter uppercase underline decoration-primary decoration-2 underline-offset-8">MESSAGES</h1>
        <PlusSquare className="w-6 h-6 text-primary" />
      </div>
      
      <div className="p-4">
        <div className="bg-surface flex items-center gap-3 px-4 py-3 rounded-xl border border-white/5 mb-6">
          <Search className="w-4 h-4 text-white/20" />
          <input className="bg-transparent outline-none text-xs flex-grow" placeholder="Search for vibes..." />
        </div>

        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar mb-4 border-b border-white/5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 p-0.5 relative">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=online${i}`} className="w-full h-full rounded-full" alt="friend" />
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-4 border-background" />
                </div>
              </div>
              <span className="text-[9px] font-black text-white/20 uppercase tracking-tighter">Live</span>
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {CHATS.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => setSelectedChat(chat)}
              className="flex items-center gap-4 p-3 active:bg-white/5 rounded-2xl transition-all cursor-pointer group hover:bg-white/[0.02]"
            >
              <div className="w-14 h-14 rounded-full bg-white/10 flex-shrink-0 overflow-hidden ring-1 ring-white/10">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.avatarSeed}`} className="w-full h-full" alt="avatar" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-black text-xs uppercase tracking-tight italic group-hover:text-primary transition-colors">{chat.name}</span>
                  <span className="text-[9px] text-white/20 font-mono uppercase tracking-widest">{chat.time}</span>
                </div>
                <p className="text-[11px] text-white/40 line-clamp-1 font-medium">
                  {chat.lastMessage}
                </p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(223,255,0,0.4)]">
                   <span className="text-[9px] font-black text-black">{chat.unread}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
