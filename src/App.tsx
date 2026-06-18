import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, GraduationCap, Lock, LogOut } from 'lucide-react';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import { SearchState, SavedChat } from './types';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [rollNumber, setRollNumber] = useState<string | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'auth' | 'dashboard' | 'chat'>('auth');
  const [currentSearch, setCurrentSearch] = useState<SearchState | null>(null);
  const [savedChats, setSavedChats] = useState<SavedChat[]>([]);

  // Toggle Dark/Light Mode
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // Load and apply theme and credentials on initialization
  useEffect(() => {
    // Dark mode by default
    document.documentElement.classList.add('dark');
    
    // Load student roll number from local storage
    const savedRoll = localStorage.getItem('aitr_roll_number');
    if (savedRoll) {
      setRollNumber(savedRoll);
      setCurrentScreen('dashboard');
    }

    // Load saved diagnostics sessions
    const savedSessions = localStorage.getItem('aitr_saved_chats');
    if (savedSessions) {
      try {
        setSavedChats(JSON.parse(savedSessions));
      } catch (err) {
        console.error("Unable to parse historical chats:", err);
      }
    }
  }, []);

  const handleLoginSuccess = (roll: string) => {
    localStorage.setItem('aitr_roll_number', roll);
    setRollNumber(roll);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('aitr_roll_number');
    localStorage.removeItem('aitr_saved_chats');
    setRollNumber(null);
    setSavedChats([]);
    setCurrentSearch(null);
    setCurrentScreen('auth');
  };

  const handleSearchSubmit = (search: SearchState) => {
    setCurrentSearch(search);
    setCurrentScreen('chat');
  };

  const handleSaveChats = (updatedChats: SavedChat[]) => {
    setSavedChats(updatedChats);
    localStorage.setItem('aitr_saved_chats', JSON.stringify(updatedChats));
  };

  const handleBackToSearch = () => {
    setCurrentSearch(null);
    setCurrentScreen('dashboard');
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-500 selection:bg-purple-500/30 selection:text-purple-300 ${
      theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      
      {/* Absolute top grid backgrounds for dashboard/chat pages */}
      {currentScreen !== 'auth' && (
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-purple-600/5 to-transparent pointer-events-none" />
      )}

      {/* Dynamic Shell Navigation Bar */}
      {currentScreen !== 'auth' && (
        <nav className={`relative z-20 border-b backdrop-blur-md transition-all duration-300 ${
          theme === 'dark' ? 'border-zinc-900 bg-[#050505]/75' : 'border-gray-200/80 bg-white/75'
        }`}>
          <div className="max-w-6xl w-full mx-auto px-6 h-16 flex items-center justify-between">
            
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleBackToSearch}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                <span className="text-sm font-black italic text-white leading-none">L</span>
              </div>
              <div>
                <span className="font-display font-black text-sm tracking-tighter uppercase text-white hover:text-purple-400 transition-colors">LIFE COPILOT <span className="text-purple-500">AI</span></span>
                <span className={`text-[9px] block font-mono tracking-widest uppercase ${theme === 'dark' ? 'text-zinc-500' : 'text-zinc-400'}`}>AITR Indore</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Cadet Status Tag */}
              <div className={`px-3 py-1 rounded-full border text-[11px] font-mono flex items-center gap-1.5 ${
                theme === 'dark' ? 'border-zinc-805 bg-zinc-900/40 text-zinc-400' : 'border-gray-150 bg-white text-gray-600 shadow-xs'
              }`}>
                <Lock className="w-3 h-3 text-purple-400" />
                <span className="max-sm:hidden">CADET:</span>
                <span className="text-purple-400 font-bold">{rollNumber}</span>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                type="button"
                className={`p-2 rounded-full border transition-all ${
                  theme === 'dark' 
                    ? 'border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-white' 
                    : 'border-gray-200 bg-white text-gray-500 hover:text-gray-900 shadow-xs'
                }`}
                aria-label="Toggle layout theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Signout Button */}
              <button
                onClick={handleLogout}
                type="button"
                className={`p-2 rounded-full border transition-all ${
                  theme === 'dark'
                    ? 'border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-rose-400 hover:border-rose-500/20'
                    : 'border-gray-200 bg-white text-gray-500 hover:text-rose-600 hover:shadow-xs'
                }`}
                title="Disconnect Cadet Credentials"
                aria-label="Disconnect Credentials"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>
        </nav>
      )}

      {/* Screen Router Viewports */}
      <div className={`flex-1 flex flex-col ${currentScreen !== 'auth' ? 'py-10 px-6 max-md:py-6 max-md:px-4' : ''}`}>
        <AnimatePresence mode="wait">
          {currentScreen === 'auth' && (
            <motion.div
              key="auth-view"
              className="flex-1 flex flex-col justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <AuthPage 
                onLoginSuccess={handleLoginSuccess} 
                theme={theme} 
                toggleTheme={toggleTheme} 
              />
            </motion.div>
          )}

          {currentScreen === 'dashboard' && rollNumber && (
            <motion.div
              key="dashboard-view"
              className="flex-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <Dashboard 
                rollNumber={rollNumber} 
                theme={theme} 
                onSearchSubmit={handleSearchSubmit}
                onLogout={handleLogout}
              />
            </motion.div>
          )}

          {currentScreen === 'chat' && rollNumber && (
            <motion.div
              key="chat-view"
              className="flex-1 flex flex-col"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <ChatInterface
                initialSearch={currentSearch}
                savedChats={savedChats}
                onSaveChats={handleSaveChats}
                onBackToSearch={handleBackToSearch}
                theme={theme}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
