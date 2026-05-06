/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode } from 'react';
import { Camera, Video, Type, Music, MapPin, AtSign, Loader2 } from 'lucide-react';
import { db, auth, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Create() {
  const [content, setContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handlePost = async () => {
    if (!content.trim() || isPosting) return;

    const user = auth.currentUser;
    if (!user) return;

    setIsPosting(true);
    setStatus('idle');
    const path = 'posts';
    try {
      await addDoc(collection(db, path), {
        authorId: user.uid,
        authorName: user.displayName || user.email?.split('@')[0],
        content: content.trim(),
        likesCount: 0,
        commentsCount: 0,
        type: 'text',
        createdAt: serverTimestamp(),
      });
      setContent('');
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (e) {}
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="h-full w-full pt-20 px-6 flex flex-col relative z-10">
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl glass p-1 overflow-hidden shrink-0">
          <div className="w-full h-full rounded-[14px] bg-slate-800 overflow-hidden">
            <img src={auth.currentUser?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${auth.currentUser?.uid}`} alt="avatar" />
          </div>
        </div>
        <textarea 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Spread the Nexus Pulse..." 
          className="bg-transparent flex-1 resize-none h-40 text-xl font-medium outline-none placeholder:text-white/20 text-white/90"
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <CreateOption icon={<Video className="text-indigo-400" />} label="Moment" />
        <CreateOption icon={<Camera className="text-cyan-400" />} label="Photo" />
        <CreateOption icon={<Music className="text-purple-400" />} label="Audio" />
        <CreateOption icon={<AtSign className="text-rose-400" />} label="Shout" />
      </div>

      <div className="mt-auto pb-16 space-y-4">
        {status === 'success' && (
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-2xl text-green-400 text-xs font-bold uppercase tracking-widest text-center animate-bounce">
            Pulse active on the network! ⚡️
          </div>
        )}
        {status === 'error' && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-500 text-xs font-bold uppercase tracking-widest text-center">
            Link failure. Check Nexus status.
          </div>
        )}
        <button 
          onClick={handlePost}
          disabled={!content.trim() || isPosting}
          className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold uppercase tracking-widest rounded-3xl disabled:opacity-30 transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/20"
        >
          {isPosting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Syncing...
            </>
          ) : (
            'Initiate Pulse'
          )}
        </button>
      </div>
    </div>
  );
}

function CreateOption({ icon, label }: { icon: ReactNode, label: string }) {
  return (
    <button className="flex items-center gap-3 glass px-5 py-3 rounded-2xl hover:bg-white/10 transition-all active:scale-95">
      {icon}
      <span className="font-bold text-xs uppercase tracking-widest text-white/60">{label}</span>
    </button>
  );
}
