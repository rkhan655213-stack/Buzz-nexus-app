/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, Video, Search, MoreVertical, CheckCheck, Loader2, Sparkles, Send, Zap } from 'lucide-react';
import { db, auth, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, where, getDocs, limit } from 'firebase/firestore';

interface ChatData {
  id: string;
  participants: string[];
  lastMessage: string;
  lastMessageAt: any;
}

interface MessageData {
  id: string;
  senderId: string;
  text: string;
  createdAt: any;
}

export default function Messages() {
  const [chats, setChats] = useState<ChatData[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!currentUser) return;

    const path = 'chats';
    const q = query(
      collection(db, path),
      where('participants', 'array-contains', currentUser.uid),
      orderBy('lastMessageAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const c = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ChatData[];
      setChats(c);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error('Chats error:', err);
      setError('Connection to Nexus lost.');
      setLoading(false);
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (e) {}
    });

    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    if (!selectedChatId) return;

    const path = `chats/${selectedChatId}/messages`;
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'asc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const m = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MessageData[];
      setMessages(m);
    }, (err) => {
      console.error('Messages error:', err);
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (e) {}
    });

    return () => unsubscribe();
  }, [selectedChatId]);

  const sendMessage = async () => {
    if (!inputText.trim() || !selectedChatId || !currentUser) return;

    const path = `chats/${selectedChatId}/messages`;
    try {
      await addDoc(collection(db, path), {
        senderId: currentUser.uid,
        chatId: selectedChatId,
        text: inputText.trim(),
        createdAt: serverTimestamp(),
      });
      setInputText('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  if (selectedChatId) {
    const activeChat = chats.find(c => c.id === selectedChatId);
    const otherParticipant = activeChat?.participants.find(p => p !== currentUser?.uid);

    return (
      <div className="h-full w-full flex flex-col bg-background relative z-10">
        <div className="px-6 py-4 flex items-center gap-4 bg-white/5 backdrop-blur-xl border-b border-white/10 pt-16 rounded-b-[40px]">
          <button onClick={() => setSelectedChatId(null)} className="text-white/40 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <div className="w-12 h-12 rounded-2xl bg-slate-700 overflow-hidden border border-white/10">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${otherParticipant}`} alt="avatar" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm tracking-tight">Vibrating Session</h3>
            <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest px-2 py-0.5 bg-green-500/10 rounded-full">Online</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col no-scrollbar">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.senderId === currentUser?.uid ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-[24px] text-sm leading-relaxed ${m.senderId === currentUser?.uid ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 rounded-tr-none' : 'bg-white/5 text-white/80 rounded-tl-none border border-white/10 backdrop-blur-sm'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 pb-32">
          <div className="flex bg-white/5 backdrop-blur-md rounded-[24px] p-1.5 items-center gap-3 border border-white/10 shadow-2xl">
            <input 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Vibrate a message..."
              className="flex-1 bg-transparent px-5 py-3 outline-none text-sm text-white/80"
            />
            <button onClick={sendMessage} className="w-12 h-12 bg-indigo-500 rounded-[18px] text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:bg-indigo-400 transition-colors">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full pt-16 flex flex-col bg-background relative z-10">
      <div className="px-6 py-4 flex justify-between items-center glass rounded-b-[32px] border-b border-white/10">
        <h2 className="text-xl font-bold tracking-tight uppercase opacity-80">Message Central</h2>
        <div className="flex gap-3">
          <button className="p-2.5 glass rounded-xl text-white/30 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2.5 glass rounded-xl text-white/30 hover:text-white transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 mt-4 no-scrollbar pb-32">
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
          </div>
        ) : error ? (
          <div className="h-64 flex flex-col items-center justify-center p-8 text-center bg-rose-500/5 rounded-3xl border border-rose-500/10">
            <Zap size={32} className="text-rose-500 mb-4 opacity-50" />
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Interface Unavailable</h3>
            <p className="text-[10px] text-white/40 mt-2 uppercase tracking-tighter">Connection to Nexus backbone is severed.</p>
          </div>
        ) : chats.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center p-8 text-center glass rounded-3xl mt-4">
            <Sparkles size={32} className="mb-4 text-white/10" />
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Silence across all nodes.</span>
          </div>
        ) : (
          <div className="space-y-3">
            {chats.map((chat) => {
              const otherParticipant = chat.participants.find(p => p !== currentUser?.uid);
              return (
                <div 
                  key={chat.id} 
                  onClick={() => setSelectedChatId(chat.id)}
                  className="p-4 glass rounded-3xl flex gap-4 items-center cursor-pointer hover:bg-white/10 transition-all active:scale-[0.98]"
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-700 overflow-hidden border border-white/10 shadow-lg relative">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${otherParticipant}`} alt="avatar" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-sm truncate text-white tracking-tight">Active Node</h3>
                      <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest">Syncing</span>
                    </div>
                    <p className="text-xs truncate text-white/40 font-medium">{chat.lastMessage || 'Open communication channel...'}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
