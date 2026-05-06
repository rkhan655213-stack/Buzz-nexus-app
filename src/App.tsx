/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  PlusSquare, 
  MessageCircle, 
  User, 
  Zap,
  LogIn,
  Loader2
} from 'lucide-react';
import { auth, logout } from './lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import Login from './components/Login';
import Feed from './components/Feed';
import Discover from './components/Discover';
import Create from './components/Create';
import Messages from './components/Messages';
import Profile from './components/Profile';
import AIChat from './components/AIChat';

type Tab = 'home' | 'discover' | 'create' | 'messages' | 'profile' | 'ai';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Feed />;
      case 'discover': return <Discover />;
      case 'create': return <Create />;
      case 'messages': return <Messages />;
      case 'profile': return <Profile user={user} onLogout={logout} />;
      case 'ai': return <AIChat />;
      default: return <Feed />;
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );
  }

  if (!user) {
    return <Login onSuccess={() => {}} />;
  }

  return (
    <div className="flex flex-col h-screen bg-background text-white overflow-hidden font-sans relative">
      {/* Background Mesh Gradients */}
      <div className="mesh-gradient-top" />
      <div className="mesh-gradient-bottom" />

      {/* Header - Frosted Glass */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center glass-indigo border-b border-white/10 rounded-b-3xl">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-indigo-500/20 blur-lg rounded-xl" />
            <div className="relative w-full h-full bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/10">
              <Zap size={20} className="fill-white text-white drop-shadow-sm" />
            </div>
          </div>
          <h1 className="text-xl font-black tracking-tight uppercase opacity-80">Buzz Nexus</h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setActiveTab('ai')}
            className={`p-2.5 rounded-xl transition-all duration-300 ${activeTab === 'ai' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/5 hover:bg-white/10 text-white/50'}`}
          >
            <Zap size={18} className={activeTab === 'ai' ? 'fill-current' : ''} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="h-full w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation - Frosted Glass */}
      <div className="fixed bottom-6 left-6 right-6 z-50">
        <nav className="glass rounded-[32px] px-8 py-4 flex justify-between items-center shadow-2xl">
          <NavButton 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
            icon={<Home size={22} />} 
            label="Home"
          />
          <NavButton 
            active={activeTab === 'discover'} 
            onClick={() => setActiveTab('discover')} 
            icon={<Search size={22} />} 
            label="Search"
          />
          <NavButton 
            active={activeTab === 'create'} 
            onClick={() => setActiveTab('create')} 
            icon={<PlusSquare size={22} />} 
            label="Pulse"
          />
          <NavButton 
            active={activeTab === 'messages'} 
            onClick={() => setActiveTab('messages')} 
            icon={<MessageCircle size={22} />} 
            label="Chat"
          />
          <NavButton 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')} 
            icon={<User size={22} />} 
            label="Space"
          />
        </nav>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${active ? 'text-indigo-400 scale-105' : 'text-white/30 hover:text-white/60'}`}
    >
      <div className="relative">
        {icon}
        {active && (
          <motion.div 
            layoutId="nav-glow"
            className="absolute inset-0 bg-indigo-500/30 blur-xl rounded-full -z-10 scale-150"
          />
        )}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest leading-none mt-1">{label}</span>
    </button>
  );
}
