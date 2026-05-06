import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageCircle, Share2, Music, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

const SHORTS_DATA = [
  {
    id: 1,
    user: 'buzz_creator',
    desc: 'The future of social is BUZZ! 🚀 #buzz #tech #future',
    music: 'Original Sound - Buzz AI',
    likes: '1.2M',
    comments: '4.5k',
    color: 'bg-neutral-900'
  },
  {
    id: 2,
    user: 'vibe_check',
    desc: 'Golden hour hits different in neon. ✨ #aesthetic #vibes',
    music: 'Lofi Beats - Chill Station',
    likes: '890k',
    comments: '1.2k',
    color: 'bg-neutral-800'
  }
];

export const ShortsView = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextShort = () => {
    setCurrentIndex((prev) => (prev + 1) % SHORTS_DATA.length);
  };

  const current = SHORTS_DATA[currentIndex];

  return (
    <div className="h-screen w-full bg-black relative overflow-hidden" onClick={nextShort}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className={cn("absolute inset-0 flex items-center justify-center", current.color)}
        >
          {/* Simulated Video Content */}
          <div className="text-white/5 font-black text-9xl absolute pointer-events-none select-none uppercase -rotate-12 italic">
            BUZZ VIDEO
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
          
          {/* Bottom Info */}
          <div className="absolute inset-x-0 bottom-0 p-6 pb-28">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden p-0.5">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${current.user}`} className="w-full h-full rounded-full" alt="avatar" />
              </div>
              <div>
                <h3 className="font-black text-sm uppercase italic tracking-tighter">@{current.user}</h3>
                <button className="text-[10px] bg-primary text-black px-2 py-0.5 rounded-sm font-black mt-1">FOLLOW</button>
              </div>
            </div>
            <p className="text-sm text-white/90 max-w-[80%] line-clamp-2 mb-4">{current.desc}</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center animate-spin-slow">
                <Music className="w-3 h-3" />
              </div>
              <span className="text-xs font-medium text-white/60 truncate max-w-[200px]">{current.music}</span>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="absolute right-4 bottom-32 flex flex-col items-center gap-6 z-20">
            <div className="flex flex-col items-center gap-1 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:scale-110 active:scale-95 transition-all">
                <Heart className="w-6 h-6 text-white group-hover:text-red-500 transition-colors" />
              </div>
              <span className="text-[10px] font-black">{current.likes}</span>
            </div>
            
            <div className="flex flex-col items-center gap-1 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:scale-110 transition-all">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black">{current.comments}</span>
            </div>

            <div className="flex flex-col items-center gap-1 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:scale-110 transition-all">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black tracking-widest uppercase">Buzz</span>
            </div>

            <div className="w-12 h-12 p-2 bg-neutral-900 rounded-full border border-white/10 relative mt-4">
              <div className="w-full h-full rounded-full bg-primary/20 animate-pulse absolute inset-0" />
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=music${current.id}`} className="w-full h-full rounded-full relative" alt="record" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute top-12 left-0 right-0 flex justify-center gap-4 z-30">
        <span className="text-xs font-black uppercase tracking-widest text-white/40 italic">Following</span>
        <span className="text-xs font-black uppercase tracking-widest text-primary italic border-b-2 border-primary">For You</span>
      </div>
    </div>
  );
};
