/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, Volume2, Sparkles, Loader2, Zap } from 'lucide-react';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';

interface PostData {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  createdAt: any;
}

export default function Feed() {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const path = 'posts';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(20));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const p = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PostData[];
      setPosts(p);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error('Feed error:', err);
      // We don't throw here to avoid crashing the whole view
      setError('Connection to Nexus lost. Operating in offline mode.');
      setLoading(false);
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch (e) {
        // Log handled error
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-black p-8 text-center">
        <div className="w-16 h-16 bg-rose-500/10 rounded-3xl flex items-center justify-center text-rose-500 mb-6">
          <Zap size={32} />
        </div>
        <h3 className="text-xl font-black tracking-tight text-white uppercase italic">Nexus Offline</h3>
        <p className="text-white/40 text-xs mt-3 uppercase tracking-widest leading-loose max-w-[240px]">
          Unable to reach the neural backend. Check your local mesh connection.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-8 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
        >
          Re-establish Link
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-black p-8 text-center">
        <Sparkles className="w-12 h-12 text-primary mb-4 opacity-20" />
        <h3 className="text-xl font-black italic tracking-tighter text-zinc-500 uppercase">Nothing buzzing yet...</h3>
        <p className="text-zinc-700 text-sm mt-2 font-bold uppercase tracking-widest leading-none">Be the first to create the noise.</p>
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory bg-background relative z-10 no-scrollbar">
      {posts.map((video, idx) => (
        <section key={video.id} className="h-full w-full snap-start relative flex flex-col justify-end pb-32 px-6 overflow-hidden">
          {/* Background Gradient & Noise */}
          <div className={`absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-background to-background`} />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-150 contrast-150" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          
          {/* Interaction Overlay */}
          <div className="relative z-10 flex justify-between items-end">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 mr-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl glass p-0.5 overflow-hidden">
                   <div className="w-full h-full rounded-[14px] bg-slate-800 overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${video.authorId}`} alt="avatar" />
                   </div>
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">{video.authorName}</h3>
                  <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest leading-none mt-0.5">Nexus Pulse</p>
                </div>
              </div>
              <p className="text-sm text-white/80 mt-1 line-clamp-3 font-medium leading-relaxed max-w-sm">{video.content}</p>
              <div className="flex items-center gap-2 mt-5 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] italic">
                <Volume2 size={12} className="text-indigo-500" />
                <span className="truncate">Nexus Frequencies - {video.authorName}</span>
              </div>
            </motion.div>
            
            <div className="flex flex-col gap-6 items-center">
              <InteractionButton icon={<Heart size={24} className="fill-transparent group-hover:fill-rose-500 group-hover:text-rose-500 transition-colors" />} count={video.likesCount.toString()} index={0} />
              <InteractionButton icon={<MessageCircle size={24} />} count={video.commentsCount.toString()} index={1} />
              <InteractionButton icon={<Share2 size={24} />} count="Sync" index={2} />
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.5 }}
                className="w-12 h-12 rounded-2xl glass p-1 shadow-lg"
              >
                <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-900 border border-white/5">
                   <img src={`https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=100&h=100&seed=${video.id}`} alt="music" className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function InteractionButton({ icon, count, index }: { icon: ReactNode, count: string, index: number }) {
  return (
    <motion.button 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + (index * 0.1) }}
      className="flex flex-col items-center gap-1 group"
    >
      <div className="p-2 transition-transform active:scale-75 group-hover:scale-110">
        {icon}
      </div>
      <span className="text-[11px] font-black tracking-tighter">{count}</span>
    </motion.button>
  );
}
