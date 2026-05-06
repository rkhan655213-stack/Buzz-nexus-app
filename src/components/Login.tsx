import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, Mail, Phone, Lock, User, Github, Chrome, ArrowRight, Loader2, Zap } from 'lucide-react';
import { auth, signInWithGoogle, signInWithEmailAndPassword, createUserWithEmailAndPassword } from '../lib/firebase';

interface LoginProps {
  onSuccess: () => void;
}

export default function Login({ onSuccess }: LoginProps) {
  const [mode, setMode] = useState<'options' | 'email' | 'signup' | 'phone'>('options');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      onSuccess();
    } catch (err: any) {
      if (err.code !== 'auth/cancelled-popup-request') {
        setError('Google connection failed. Try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      if (mode === 'email') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message.includes('auth/') ? 'Invalid credentials' : 'Connection failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Mesh Gradients */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] animate-pulse delay-1000" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-12">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="relative w-24 h-24 mx-auto mb-8"
          >
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 bg-indigo-500/30 rounded-[32px] blur-2xl animate-pulse" />
            
            {/* Logo Layers */}
            <div className="relative w-full h-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-[30px] p-0.5 shadow-2xl overflow-hidden">
              <div className="w-full h-full bg-slate-950 rounded-[28px] flex items-center justify-center relative overflow-hidden">
                {/* Abstract shapes in background */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/20 blur-xl" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-pink-500/20 blur-xl" />
                
                {/* Main Icon */}
                <Zap size={40} className="text-white fill-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
              </div>
            </div>

            {/* Orbiting Ring Decor */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 border border-white/5 rounded-[40px] pointer-events-none"
            />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tight uppercase mb-3 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">Buzz Nexus</h1>
          <p className="text-white/40 text-sm font-medium tracking-[0.2em] uppercase">Unified Intelligence Hub</p>
        </div>

        <div className="glass p-8 rounded-[40px] border border-white/10 shadow-2xl backdrop-blur-3xl">
          <AnimatePresence mode="wait">
            {mode === 'options' && (
              <motion.div 
                key="options"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <LoginButton 
                  icon={<Chrome size={20} />} 
                  label="Connect via Google" 
                  onClick={handleGoogleLogin}
                  primary
                />
                <LoginButton 
                  icon={<Mail size={20} />} 
                  label="Nexus ID / Email" 
                  onClick={() => setMode('email')}
                />
                <LoginButton 
                  icon={<Phone size={20} />} 
                  label="Secure Mobile Link" 
                  onClick={() => setMode('phone')}
                />
                
                <div className="pt-6 border-t border-white/5 text-center">
                  <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mb-4">New to the Nexus?</p>
                  <button 
                    onClick={() => setMode('signup')}
                    className="text-indigo-400 text-xs font-black uppercase hover:text-indigo-300 transition-colors"
                  >
                    Initiate Signal (Sign Up)
                  </button>
                </div>
              </motion.div>
            )}

            {(mode === 'email' || mode === 'signup') && (
              <motion.form 
                key="email-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleEmailAuth}
                className="space-y-5"
              >
                <div className="flex items-center gap-2 mb-6">
                  <button type="button" onClick={() => setMode('options')} className="text-white/30 hover:text-white">
                    <ArrowRight size={20} className="rotate-180" />
                  </button>
                  <h2 className="text-sm font-bold uppercase tracking-widest opacity-80">
                    {mode === 'email' ? 'Nexus Authorization' : 'New Identity Signal'}
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Gmail / Identity</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@nexus.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500/50 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Access Protocol (Password)</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500/50 transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-rose-500 text-[10px] font-bold uppercase text-center mt-2">{error}</p>}

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 size={18} className="animate-spin" /> : (
                    <>
                      {mode === 'email' ? 'Access Nexus' : 'Create Identity'}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {mode === 'phone' && (
              <motion.div 
                key="phone"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center text-rose-500 mx-auto mb-6">
                  <Zap size={32} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Mobile Link Inactive</h3>
                <p className="text-[10px] text-white/30 uppercase leading-loose mb-8">
                  Security patch 4.2 required. Phone authentication must be enabled in the Nexus Core panel.
                </p>
                <button 
                  onClick={() => setMode('options')}
                  className="text-indigo-400 text-xs font-black uppercase"
                >
                  Return to Hub
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <p className="text-center mt-12 text-[10px] text-white/20 font-bold uppercase tracking-[0.3em]">
          Secure Neural Encryption Active
        </p>
      </motion.div>
    </div>
  );
}

function LoginButton({ icon, label, onClick, primary = false }: { icon: React.ReactNode, label: string, onClick: () => void, primary?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full py-4 px-6 rounded-2xl flex items-center gap-4 transition-all active:scale-[0.98] border ${
        primary 
          ? 'bg-white text-black font-black border-transparent shadow-lg' 
          : 'bg-white/5 text-white/60 font-bold border-white/10 hover:bg-white/10 hover:text-white'
      }`}
    >
      <div className={primary ? 'text-indigo-600' : 'text-white/30'}>{icon}</div>
      <span className="text-[11px] uppercase tracking-widest">{label}</span>
      <ArrowRight size={14} className="ml-auto opacity-20" />
    </button>
  );
}
