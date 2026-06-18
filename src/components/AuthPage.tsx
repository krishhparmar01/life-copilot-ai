import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, AlertCircle, ShieldCheck, ArrowRight, Sun, Moon, Info } from 'lucide-react';

interface AuthPageProps {
  onLoginSuccess: (rollNumber: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export default function AuthPage({ onLoginSuccess, theme, toggleTheme }: AuthPageProps) {
  const [rollNumber, setRollNumber] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isVibrating, setIsVibrating] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Roll number validation: regex ^0827CS251\d{3}$
    const rollRegex = /^0827CS251\d{3}$/;
    const trimmedRoll = rollNumber.trim().toUpperCase();

    if (!trimmedRoll) {
      setError("Please key in your college roll number.");
      triggerErrorState();
      return;
    }

    if (!rollRegex.test(trimmedRoll)) {
      setError("Only valid Acropolis CS students (0827CS251XXX) can access LifeCopilot.");
      triggerErrorState();
      return;
    }

    setLoading(true);
    // Simulate premium biometric approval loading
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(trimmedRoll);
    }, 1200);
  };

  const triggerErrorState = () => {
    setIsVibrating(true);
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    setTimeout(() => setIsVibrating(false), 500);
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between p-6 transition-colors duration-500 font-sans ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Background radial blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full filter blur-[100px] opacity-25 transition-colors duration-500 ${theme === 'dark' ? 'bg-purple-600' : 'bg-purple-200'}`} />
        <div className={`absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full filter blur-[100px] opacity-25 transition-colors duration-500 ${theme === 'dark' ? 'bg-blue-600' : 'bg-blue-200'}`} />
      </div>

      {/* Header with Theme Toggle */}
      <header className="relative z-10 flex justify-between items-center max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <span className="text-2xl font-bold italic tracking-tighter text-white">L</span>
          </div>
          <div>
            <h1 className="font-display font-black text-xl tracking-wide uppercase">Life Copilot <span className="text-purple-500">AI</span></h1>
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block">Campus OS v1.0</span>
          </div>
        </div>

        <button
          onClick={toggleTheme}
          type="button"
          className={`p-2.5 rounded-full border transition-all duration-300 ${
            theme === 'dark' 
              ? 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800' 
              : 'border-gray-200 bg-white/60 text-gray-500 hover:text-gray-900 shadow-sm'
          }`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Authentication Card */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-12">
        <motion.div
          animate={isVibrating ? { x: [-10, 10, -10, 10, -8, 8, -5, 5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className={`w-full max-w-md rounded-[32px] p-8 max-md:p-6 transition-all duration-300 border backdrop-blur-xl relative ${
            theme === 'dark' 
              ? 'bg-zinc-900/30 border-zinc-800 text-white shadow-[0_0_50px_rgba(168,85,247,0.15)]' 
              : 'glass-light shadow-xl shadow-gray-200/50 text-gray-900'
          }`}
        >
          {/* Subtle decoration blobs for authentication panel */}
          {theme === 'dark' && (
            <>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/15 rounded-full blur-[50px] pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-600/15 rounded-full blur-[50px] pointer-events-none"></div>
            </>
          )}

          <div className="text-center mb-8">
            <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
              theme === 'dark' 
                ? 'bg-zinc-950 border-zinc-800 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                : 'bg-white border-gray-100 text-purple-600 shadow-sm'
            }`}>
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h2 className="font-display font-black text-3xl max-md:text-2xl tracking-tighter uppercase">
              LIFE COPILOT <span className="bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 text-transparent bg-clip-text">AI</span>
            </h2>
            <p className={`mt-2 text-sm font-semibold tracking-wide uppercase ${theme === 'dark' ? 'text-zinc-400' : 'text-gray-500'}`}>
              One AI. Every Problem. One Solution.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label 
                htmlFor="roll-input" 
                className={`block text-[10px] font-bold tracking-widest uppercase mb-2 ${
                  theme === 'dark' ? 'text-zinc-500' : 'text-gray-500'
                }`}
              >
                Enter College Roll Number
              </label>
              <div className="relative">
                <input
                  id="roll-input"
                  type="text"
                  placeholder="0827CS251001"
                  value={rollNumber}
                  onChange={(e) => {
                    setError(null);
                    setRollNumber(e.target.value.toUpperCase());
                  }}
                  disabled={loading}
                  className={`w-full px-5 py-4 rounded-2xl text-base font-mono tracking-wider transition-all duration-300 outline-none border ${
                    theme === 'dark'
                      ? 'bg-black/50 border-zinc-700 text-white placeholder-zinc-650 focus:border-purple-500'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20'
                  }`}
                  maxLength={12}
                />
              </div>
              <p className={`mt-2 text-xs flex items-start gap-1.5 leading-relaxed ${
                theme === 'dark' ? 'text-zinc-505' : 'text-neutral-405'
              }`}>
                <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                Valid AITR CS student range: 0827CS251000 - 0827CS251999 (e.g. 0827CS251042).
              </p>
            </div>

            {/* Error Message */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="p-3.5 rounded-xl flex items-start gap-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-sans font-medium">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              id="btn-login-submit"
              type="submit"
              disabled={loading}
              className={`w-full py-5 px-6 rounded-2xl font-display font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-300 shadow-md ${
                loading
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700/30'
                  : 'bg-white text-black hover:bg-purple-400 hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]'
              }`}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border-2 border-black/25 border-t-black animate-spin" />
                  <span>Verifying Credentials...</span>
                </div>
              ) : (
                <>
                  <span>Initialize Pilot Session</span>
                  <ArrowRight className="w-4 h-4 stroke-[3px]" />
                </>
              )}
            </button>
          </form>

          {/* Quick info credentials placeholder */}
          <div className={`mt-8 pt-6 border-t font-sans text-[11px] flex justify-between items-center ${
            theme === 'dark' ? 'border-zinc-800/60 text-zinc-500' : 'border-gray-150 text-neutral-400'
          }`}>
            <span>AITR Indore Prototype V1.0.0</span>
            <span className="font-mono">IP: 172.16.50.4</span>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className={`relative z-10 text-center text-xs font-sans py-4 mt-6 ${
        theme === 'dark' ? 'text-zinc-500' : 'text-zinc-400'
      }`}>
        <p>© 2026 Acropolis Institute of Technology and Research - Indore Campus OS.</p>
        <p className="mt-1 opacity-80 font-medium whitespace-nowrap">LifeCopilot handles academic and lifestyle queries with military-grade precision.</p>
      </footer>
    </div>
  );
}
