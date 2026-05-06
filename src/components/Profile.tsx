/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Grid, Bookmark, Tag, MapPin, Link as LinkIcon, LogOut, Loader2, Download } from 'lucide-react';
import { ReactNode } from 'react';
import { User as FirebaseUser } from 'firebase/auth';

export default function Profile({ user, onLogout }: { user: FirebaseUser | null, onLogout: () => void }) {
  const [showSettings, setShowSettings] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  if (!user) return null;

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="h-full w-full pt-16 overflow-y-auto bg-transparent relative z-10 no-scrollbar pb-32">
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-[60] glass backdrop-blur-2xl p-8 pt-20"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tight">Nexus Settings</h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center"
              >
                <LinkIcon size={20} className="rotate-45" />
              </button>
            </div>
            
            <div className="space-y-4">
              <SettingsItem label="Neural Sync Mode" desc="Enable background data vibration" />
              <SettingsItem label="Privacy Cloak" desc="Hidden from non-nexus nodes" defaultOn />
              
              {deferredPrompt && (
                <button 
                  onClick={handleInstall}
                  className="w-full p-5 glass rounded-3xl flex justify-between items-center border border-indigo-500/30 hover:bg-indigo-500/10 transition-colors"
                >
                  <div className="text-left">
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400">Install Nexus</h4>
                    <p className="text-[10px] text-white/30 font-medium uppercase mt-1">Add to home screen for elite access</p>
                  </div>
                  <Download size={20} className="text-indigo-400" />
                </button>
              )}

              <div className="pt-8 space-y-3">
                <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-white/40">Verify Identity</button>
                <button 
                  onClick={() => {
                    onLogout();
                    setShowSettings(false);
                  }}
                  className="w-full py-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-rose-500"
                >
                  Terminate Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-8 py-8">
        <div className="flex justify-between items-start mb-8">
          <div className="relative">
            <div className={`w-28 h-28 rounded-[32px] glass p-1 shadow-2xl transition-all duration-500 ${isSyncing ? 'scale-110 shadow-indigo-500/50 rotate-3' : ''}`}>
              <div className="w-full h-full rounded-[26px] bg-slate-800 overflow-hidden border border-white/10">
                <img src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} alt="avatar" />
              </div>
            </div>
            <div className="absolute -bottom-2 translate-x-1/2 right-1/2 bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-indigo-500/40">
              {isSyncing ? 'SYNCING...' : 'NEXUS ELITE'}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={onLogout} className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-white/40 hover:text-rose-500 transition-colors">
              <LogOut size={20} />
            </button>
            <button 
              onClick={() => setShowSettings(true)}
              className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-white/40 hover:text-indigo-400 transition-colors"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tight uppercase">{user.displayName || user.email?.split('@')[0]}</h2>
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mt-1.5 opacity-80">@{user.email?.split('@')[0]} • Digital Nomad</p>
          <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-sm font-medium">
            Pioneering the hybrid future in the Buzz Nexus. ⚡️ Curator of digital vibes and autonomous intelligence fragments.
          </p>
          <div className="flex gap-6 mt-6 text-[10px] text-white/30 font-bold uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2"><MapPin size={12} className="text-indigo-500" /> Metaverse</div>
            <a href="#" className="flex items-center gap-2 text-indigo-300 underline decoration-indigo-500/30 underline-offset-4"><LinkIcon size={12} /> nexus.buzz/core</a>
          </div>
        </div>

        <div className="flex justify-around py-8 glass rounded-3xl mb-8">
          <Stat value="2.4K" label="Vibes" />
          <Stat value="892" label="Syncing" />
          <Stat value="14.5M" label="Nodes" />
        </div>

        <div className="flex gap-3">
          <button 
            onClick={handleSync}
            disabled={isSyncing}
            className={`flex-1 py-4 font-bold uppercase tracking-widest text-[11px] rounded-2xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 ${isSyncing ? 'bg-indigo-500 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'}`}
          >
            {isSyncing ? <Loader2 size={14} className="animate-spin" /> : null}
            {isSyncing ? 'SYNCHRONIZING' : 'SYNC PROFILE'}
          </button>
          <button className="flex-1 py-4 glass text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl transition-all active:scale-95">Nexus Links</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-4 gap-2 mb-4">
        <ProfileTab active icon={<Grid size={20} />} />
        <ProfileTab icon={<Bookmark size={20} />} />
        <ProfileTab icon={<Tag size={20} />} />
      </div>

      <div className="grid grid-cols-3 gap-2 px-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="aspect-square glass rounded-2xl p-1 group cursor-pointer">
            <div className="w-full h-full rounded-xl overflow-hidden relative">
              <img 
                src={`https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400&h=400&seed=${user.uid + i}`} 
                alt="post" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsItem({ label, desc, defaultOn = false }: { label: string, desc: string, defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="p-5 glass rounded-3xl flex justify-between items-center">
      <div className="flex-1">
        <h4 className="text-xs font-bold uppercase tracking-widest text-white/80">{label}</h4>
        <p className="text-[10px] text-white/30 font-medium uppercase mt-1">{desc}</p>
      </div>
      <button 
        onClick={() => setOn(!on)}
        className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${on ? 'bg-indigo-500' : 'bg-white/10'}`}
      >
        <div className={`w-4 h-4 rounded-full bg-white transition-all duration-300 ${on ? 'translate-x-6' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}

function Stat({ value, label }: { value: string, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-lg font-black italic tracking-tighter">{value}</span>
      <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mt-1">{label}</span>
    </div>
  );
}

function ProfileTab({ active, icon }: { active?: boolean, icon: ReactNode }) {
  return (
    <button className={`flex-1 py-4 flex justify-center items-center ${active ? 'border-b-2 border-primary text-primary' : 'text-zinc-600 opacity-50'}`}>
      {icon}
    </button>
  );
}
