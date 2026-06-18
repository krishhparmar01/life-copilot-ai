import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Compass, 
  UtensilsCrossed, 
  BookOpen, 
  Code, 
  FileText, 
  ChevronRight, 
  Sparkles, 
  HelpCircle,
  X,
  Map,
  DollarSign,
  Clock,
  ArrowRight
} from 'lucide-react';
import { SearchState } from '../types';

interface DashboardProps {
  rollNumber: string;
  theme: 'dark' | 'light';
  onSearchSubmit: (search: SearchState) => void;
  onLogout: () => void;
}

export default function Dashboard({ rollNumber, theme, onSearchSubmit, onLogout }: DashboardProps) {
  const [query, setQuery] = useState('');
  const [budget, setBudget] = useState<number>(150);
  const [time, setTime] = useState('Under 30m');
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  // Custom states for simulated PDF & coding utilities
  const [pdfName, setPdfName] = useState('');
  const [pdfResult, setPdfResult] = useState<string | null>(null);
  const [codeSnippet, setCodeSnippet] = useState('');
  const [codeResult, setCodeResult] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearchSubmit({
      itemQuery: query.trim(),
      maxBudget: budget,
      maxTime: time
    });
  };

  const selectQuickAction = (action: string) => {
    switch (action) {
      case 'food':
        setQuery('Bakesamosa');
        setBudget(50);
        setTime('Under 30m');
        break;
      case 'stationery':
        setQuery('Physics Lab Manual');
        setBudget(100);
        setTime('Immediate (5m)');
        break;
      case 'navigate':
        setActiveModal('campusMap');
        break;
      case 'code':
        setActiveModal('codeHelp');
        break;
      case 'pdf':
        setActiveModal('pdfSummarize');
        break;
      default:
        break;
    }
  };

  const handleSimulatePDF = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfName) return;
    setPdfResult("Analyzing...");
    setTimeout(() => {
      setPdfResult(`Successfully summarized "${pdfName}":\n\n- Key Focus: Practical procedures for AITR First-Year lab submission guidelines.\n- Important Formulae: Speed validation parameters and error constants.\n- Quick Strategy: Reference pages 14 through 22, and copy graphs accurately.`);
    }, 1500);
  };

  const handleSimulateCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeSnippet) return;
    setCodeResult("Refactoring...");
    setTimeout(() => {
      setCodeResult(`Copilot Recommendation:\n\n- Time Complexity: Optimized from O(N²) to O(N log N) using a HashMap.\n- Memory Note: Reduced garbage collection footprints during Indore local server mock requests.\n- Perfect Fix: Replace your traditional nested iteration with our optimized key-retrievel loop.`);
    }, 1200);
  };

  return (
    <div className="max-w-6xl w-full mx-auto font-sans">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pt-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-[8px] text-[10px] uppercase font-mono tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold">
              Session Live
            </span>
            <span className={`text-xs font-mono font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-zinc-500' : 'text-neutral-400'}`}>
              Indore Campus OS v1.0
            </span>
          </div>
          <h2 className="font-display font-black text-4xl tracking-tighter uppercase mt-2">
            Welcome, Cadet <span className="text-purple-400 font-mono bg-purple-500/10 px-3 py-1 rounded-[12px] border border-purple-500/20 text-3xl">{rollNumber}</span>
          </h2>
          <p className={`text-sm mt-1.5 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
            Ready to solve any campus emergency—food, supplies, or guidance codebases.
          </p>
        </div>

        <button
          onClick={onLogout}
          type="button"
          className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all duration-300 ${
            theme === 'dark' 
              ? 'border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-rose-450 hover:border-rose-500/30' 
              : 'border-gray-200 bg-white text-gray-500 hover:text-rose-500 hover:border-rose-300 hover:shadow-sm'
          }`}
        >
          Reset Session (Logout)
        </button>
      </div>

      {/* Hero Banner */}
      <div className={`p-8 rounded-[32px] mb-12 relative overflow-hidden transition-all duration-500 border ${
        theme === 'dark' 
          ? 'bg-zinc-950 border-zinc-800 shadow-[0_0_50px_rgba(168,85,247,0.1)]' 
          : 'bg-radial from-purple-50 via-white to-white border-gray-150'
      }`}>
        <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 pointer-events-none max-md:hidden">
          <div className="absolute inset-0 bg-radial-gradient from-purple-500/20 to-transparent rounded-full filter blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 text-purple-400 text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Smart Engine Online</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase leading-none tracking-tighter mb-4">
            LIFE COPILOT <span className="bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-400 text-transparent bg-clip-text">AI</span> 
            <br /><span className="text-2xl md:text-3.5xl font-extrabold text-zinc-400 tracking-tight block mt-1">ACROPOLIS CAMPUS OS</span>
          </h1>
          <p className={`mt-3 text-sm leading-relaxed font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-600'}`}>
            Instantly discover optimal ways to obtain whatever you require at AITR. LifeCopilot performs multi-factor calculations across canteen inventories, walking times, local budgets, and logistics deep-links to present the winning choice.
          </p>
        </div>
      </div>

      {/* Crucial Glassmorphic Search Input Area */}
      <section className="mb-14">
        <h3 className={`text-[10px] font-bold tracking-widest uppercase mb-4 px-1 ${
          theme === 'dark' ? 'text-zinc-500' : 'text-neutral-500'
        }`}>
          Primary Diagnostic Console (Engine Inputs)
        </h3>
        
        <form 
          onSubmit={handleSubmit}
          className={`rounded-3xl p-6 md:p-8 transition-all duration-300 border ${
            theme === 'dark' 
              ? 'bg-zinc-900/30 border-zinc-800 shadow-[0_0_30px_rgba(168,85,247,0.05)]' 
              : 'glass-light shadow-xl shadow-gray-200/40'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            
            {/* Input 1: What do you need? */}
            <div className="md:col-span-5 space-y-2">
              <label 
                htmlFor="search-query" 
                className={`text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-zinc-400' : 'text-neutral-700'
                }`}
              >
                <Search className="w-3.5 h-3.5 text-purple-400" />
                <span>What do you need?</span>
              </label>
              <div className="relative">
                <input
                  id="search-query"
                  type="text"
                  required
                  placeholder="e.g. Bakesamosa, Lab Manual, Calculator..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={`w-full px-5 py-4 rounded-2xl text-sm transition-all duration-300 outline-none border ${
                    theme === 'dark'
                      ? 'bg-black/50 border-zinc-700 text-white placeholder-zinc-650 focus:border-purple-500'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 shadow-inner'
                  }`}
                />
              </div>
            </div>

            {/* Input 2: Max Budget (₹) */}
            <div className="md:col-span-3 space-y-2">
              <label 
                htmlFor="search-budget" 
                className={`text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-zinc-400' : 'text-neutral-700'
                }`}
              >
                <DollarSign className="w-3.5 h-3.5 text-purple-400" />
                <span>Max Budget (₹)</span>
              </label>
              <div className="relative">
                <input
                  id="search-budget"
                  type="number"
                  min={1}
                  required
                  value={budget || ''}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className={`w-full px-5 py-4 rounded-2xl text-sm font-mono transition-all duration-300 outline-none border ${
                    theme === 'dark'
                      ? 'bg-black/50 border-zinc-700 text-white placeholder-zinc-650 focus:border-purple-500'
                      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-450 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 shadow-inner'
                  }`}
                />
              </div>
            </div>

            {/* Input 3: Max Time */}
            <div className="md:col-span-4 space-y-2">
              <label 
                htmlFor="search-time" 
                className={`text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-zinc-400' : 'text-neutral-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>Max Time</span>
              </label>
              <div>
                <select
                  id="search-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={`w-full px-5 py-4 rounded-2xl text-sm transition-all duration-300 outline-none border cursor-pointer appearance-none ${
                    theme === 'dark'
                      ? 'bg-black/50 border-zinc-700 text-white focus:border-purple-500'
                      : 'bg-white border-gray-200 text-gray-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20 shadow-inner'
                  }`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='${theme === 'dark' ? 'white' : 'black'}' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`,
                    backgroundPosition: 'right 16px center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '18px'
                  }}
                >
                  <option value="Immediate (5m)" className={theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-white text-black'}>Immediate (5 mins walk)</option>
                  <option value="Under 30m" className={theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-white text-black'}>Under 30m (Local/Instant)</option>
                  <option value="End of Day" className={theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-white text-black'}>End of Day (Flexible)</option>
                  <option value="Any time" className={theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-white text-black'}>Any time / Shipped</option>
                </select>
              </div>
            </div>

          </div>

          {/* Large Glowing Submit Button */}
          <div className="mt-8">
            <button
              id="btn-find-best-option"
              type="submit"
              className={`w-full py-5 text-sm font-display font-black uppercase tracking-wider rounded-2xl transition-all duration-350 flex items-center justify-center gap-2 cursor-pointer shadow-md border ${
                theme === 'dark'
                  ? 'bg-white hover:bg-purple-400 text-black border-transparent hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(168,85,247,0.4)]'
                  : 'bg-black hover:bg-purple-600 text-white border-transparent hover:scale-[1.01]'
              }`}
            >
              <Sparkles className="w-4.5 h-4.5 shrink-0" />
              <span>Find the Best Option</span>
              <ArrowRight className="w-4 h-4 ml-1 stroke-[3px]" />
            </button>
          </div>
        </form>
      </section>

      {/* Grid of Animated Quick-Action Cards */}
      <section className="mb-14">
        <h3 className={`text-[10px] font-bold tracking-widest uppercase mb-5 px-1 ${
          theme === 'dark' ? 'text-zinc-500' : 'text-neutral-500'
        }`}>
          Interactive Quick Diagnostics
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Card 1: Find Food */}
          <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => selectQuickAction('food')}
            type="button"
            className={`p-5 rounded-[24px] text-left transition-all duration-300 border flex flex-col justify-between h-44 ${
              theme === 'dark'
                ? 'bg-zinc-900/30 border-zinc-800 text-white hover:border-purple-500/40 hover:bg-zinc-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white border-gray-150 text-gray-950 hover:border-purple-400 hover:shadow-lg shadow-sm'
            }`}
          >
            <div className="p-3 rounded-xl bg-orange-500/10 text-orange-400 w-fit">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm uppercase tracking-tight">Find Food</h4>
              <p className={`text-xs mt-1 leading-snug line-clamp-2 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
                Bakesamosa, Peanut Chaat, Dal Pakwan, or Shakes.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-purple-400 font-bold mt-2.5">
                LOAD <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 2: Stationery */}
          <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => selectQuickAction('stationery')}
            type="button"
            className={`p-5 rounded-[24px] text-left transition-all duration-300 border flex flex-col justify-between h-44 ${
              theme === 'dark'
                ? 'bg-zinc-900/30 border-zinc-800 text-white hover:border-purple-500/40 hover:bg-zinc-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white border-gray-150 text-gray-950 hover:border-purple-400 hover:shadow-lg shadow-sm'
            }`}
          >
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm uppercase tracking-tight">Stationery</h4>
              <p className={`text-xs mt-1 leading-snug line-clamp-2 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
                Lab Manuals, A4 Copier Sheets, Chargers, or Calculators.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-purple-400 font-bold mt-2.5">
                LOAD <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 3: Navigate Campus */}
          <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => selectQuickAction('navigate')}
            type="button"
            className={`p-5 rounded-[24px] text-left transition-all duration-300 border flex flex-col justify-between h-44 ${
              theme === 'dark'
                ? 'bg-zinc-900/30 border-zinc-800 text-white hover:border-lime-500/40 hover:bg-zinc-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white border-gray-150 text-gray-950 hover:border-purple-400 hover:shadow-lg shadow-sm'
            }`}
          >
            <div className="p-3 rounded-xl bg-lime-500/10 text-lime-400 w-fit">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm uppercase tracking-tight">Navigate</h4>
              <p className={`text-xs mt-1 leading-snug line-clamp-2 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
                Locate Canteens, B basement shops, admin, or labs.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-lime-400 font-bold mt-2.5">
                INSPECT <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 4: Coding Help */}
          <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => selectQuickAction('code')}
            type="button"
            className={`p-5 rounded-[24px] text-left transition-all duration-300 border flex flex-col justify-between h-44 ${
              theme === 'dark'
                ? 'bg-zinc-900/30 border-zinc-800 text-white hover:border-pink-500/40 hover:bg-zinc-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white border-gray-150 text-gray-950 hover:border-purple-400 hover:shadow-lg shadow-sm'
            }`}
          >
            <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 w-fit">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm uppercase tracking-tight">Code Guard</h4>
              <p className={`text-xs mt-1 leading-snug line-clamp-2 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
                Refactor arrays, explain algorithm runtime errors & optimize space.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-pink-400 font-bold mt-2.5">
                LAUNCH <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.button>

          {/* Card 5: Summarize PDF */}
          <motion.button
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={() => selectQuickAction('pdf')}
            type="button"
            className={`p-5 rounded-[24px] text-left transition-all duration-300 border flex flex-col justify-between h-44 ${
              theme === 'dark'
                ? 'bg-zinc-900/30 border-zinc-800 text-white hover:border-blue-500/40 hover:bg-zinc-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white border-gray-150 text-gray-950 hover:border-purple-400 hover:shadow-lg shadow-sm'
            }`}
          >
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 w-fit">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm uppercase tracking-tight">PDF Digest</h4>
              <p className={`text-xs mt-1 leading-snug line-clamp-2 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-neutral-500'}`}>
                Paste class summaries, syllabi, or lab specifications.
              </p>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-blue-400 font-bold mt-2.5">
                ANALYZE <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.button>

        </div>
      </section>

      {/* Advanced Interactive Dialog/Modal Popups */}
      <AnimatePresence>
        {activeModal !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setActiveModal(null);
                setPdfResult(null);
                setCodeResult(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className={`relative z-10 w-full max-w-lg rounded-[28px] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)] border transition-all duration-300 ${
                theme === 'dark' ? 'bg-[#09090d] border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <button
                onClick={() => {
                  setActiveModal(null);
                  setPdfResult(null);
                  setCodeResult(null);
                }}
                className={`absolute top-5 right-5 p-1.5 rounded-full border transition-all cursor-pointer ${
                  theme === 'dark' ? 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900' : 'border-gray-150 text-gray-400 hover:text-black hover:bg-gray-100'
                }`}
                aria-label="Close dialogue"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal 1: Campus Navigation */}
              {activeModal === 'campusMap' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-lime-500/10 text-lime-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm uppercase tracking-tight">AITR Indore Campus layout</h4>
                      <p className={`text-[10px] uppercase font-mono tracking-wider ${theme === 'dark' ? 'text-zinc-500' : 'text-neutral-500'}`}>Official Block Layout & Local Hotspots</p>
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0c0c12] border-zinc-850' : 'bg-gray-50 border-gray-150'}`}>
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Block A (Administrative & IT)</h5>
                      <p className="text-xs mt-1 text-zinc-400 leading-relaxed font-medium">
                        Houses CS & IT lecture classrooms. Ground floor holds <strong>Acropolis College Canteen (Manasvi Foods)</strong>, known as the prime student hub for hot bakesamosa.
                      </p>
                    </div>
                    <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0c0c12] border-zinc-850' : 'bg-gray-50 border-gray-150'}`}>
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Block B (Engineering Graphics & Lab Basement)</h5>
                      <p className="text-xs mt-1 text-zinc-400 leading-relaxed font-medium">
                        First-year lecture rooms. Basement holds the <strong>College Stationery Shop</strong> for immediate lab notebooks, drafters, and chart papers. The central porch holds <strong>Campus B Cafe</strong>.
                      </p>
                    </div>
                    <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0c0c12] border-zinc-850' : 'bg-gray-50 border-gray-150'}`}>
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Block C (Library, Audis & Placement cell)</h5>
                      <p className="text-xs mt-1 text-zinc-400 leading-relaxed font-medium">
                        Ground floor holds registrar desks, admin offices, and academic records. Upper level contains quiet study zones and engineering research collections.
                      </p>
                    </div>
                    <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0c0c12] border-zinc-850' : 'bg-gray-50 border-gray-150'}`}>
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Manglia Square (1.2 KM Outlet)</h5>
                      <p className="text-xs mt-1 text-zinc-400 leading-relaxed font-medium">
                        About 15 mins walk outside the campus gate. Contains cheap xerox shops, regional Indori poha-jalebi tapris, and local general merchants.
                      </p>
                    </div>
                    <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0c0c12] border-zinc-850' : 'bg-gray-50 border-gray-150'}`}>
                      <h5 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Delivery Point (AITR Main Entrance Gate 1)</h5>
                      <p className="text-xs mt-1 text-zinc-400 leading-relaxed font-medium">
                        Riders from Blinkit or Instamart drop items here. It takes 15-20 mins, so synchronize walking beforehand.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={() => setActiveModal(null)}
                      className={`w-full py-3.5 rounded-xl text-xs font-display font-black uppercase tracking-widest transition cursor-pointer ${
                        theme === 'dark' ? 'bg-white text-black hover:bg-purple-400' : 'bg-black text-white hover:bg-neutral-800'
                      }`}
                    >
                      Dismiss Layout
                    </button>
                  </div>
                </div>
              )}

              {/* Modal 2: Coding Help */}
              {activeModal === 'codeHelp' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">
                      <Code className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm uppercase tracking-tight">Diagnostic Copilot: Code Guard</h4>
                      <p className={`text-[10px] uppercase font-mono tracking-wider ${theme === 'dark' ? 'text-zinc-500' : 'text-neutral-500'}`}>AITR coding assignment optimizer</p>
                    </div>
                  </div>

                  <form onSubmit={handleSimulateCode} className="space-y-4">
                    <div>
                      <label htmlFor="code-text" className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Paste slow or unoptimized code block</label>
                      <textarea
                        id="code-text"
                        rows={4}
                        required
                        value={codeSnippet}
                        onChange={(e) => setCodeSnippet(e.target.value)}
                        placeholder={`for (let i = 0; i < arr.length; i++) {\n  for (let j = 0; j < arr.length; j++) {\n    if (arr[i] === arr[j]) return true;\n  }\n}`}
                        className={`w-full p-3.5 rounded-xl text-xs font-mono outline-none border font-medium ${
                          theme === 'dark' ? 'bg-black border-zinc-800 text-white placeholder-zinc-700 focus:border-pink-500/40' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-405'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3.5 rounded-xl text-xs font-display font-black uppercase tracking-widest transition cursor-pointer ${
                        theme === 'dark' ? 'bg-pink-500 hover:bg-pink-450 text-white' : 'bg-pink-600 text-white hover:bg-pink-500'
                      }`}
                    >
                      Audit Algorithm
                    </button>
                  </form>

                  <AnimatePresence>
                    {codeResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className={`mt-4 p-4 rounded-xl text-xs font-mono leading-relaxed border whitespace-pre-wrap ${
                          theme === 'dark' ? 'bg-[#0a0a0f] border-pink-500/20 text-zinc-300' : 'bg-pink-50/50 border-pink-100 text-gray-800'
                        }`}
                      >
                        {codeResult}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Modal 3: Summarize PDF */}
              {activeModal === 'pdfSummarize' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-sm uppercase tracking-tight">Assignment digest engine</h4>
                      <p className={`text-[10px] uppercase font-mono tracking-wider ${theme === 'dark' ? 'text-zinc-500' : 'text-neutral-500'}`}>Instantly dissect campus lab specifications</p>
                    </div>
                  </div>

                  <form onSubmit={handleSimulatePDF} className="space-y-4">
                    <div>
                      <label htmlFor="pdf-title" className="block text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1.5">Enter lab or assignment title</label>
                      <input
                        id="pdf-title"
                        type="text"
                        required
                        value={pdfName}
                        onChange={(e) => setPdfName(e.target.value)}
                        placeholder="e.g. Physics Lab Guideline Unit 2.pdf"
                        className={`w-full p-3.5 rounded-xl text-xs font-sans outline-none border font-medium ${
                          theme === 'dark' ? 'bg-black border-zinc-800 text-white focus:border-blue-500/40' : 'bg-gray-50 border-gray-200 text-gray-900'
                        }`}
                      />
                    </div>

                    <div className={`p-6 rounded-2xl border border-dashed text-center flex flex-col items-center justify-center ${
                      theme === 'dark' ? 'border-zinc-800 bg-black/30' : 'border-gray-200 bg-gray-50/50'
                    }`}>
                      <FileText className="w-8 h-8 text-zinc-500 mb-2" />
                      <span className="text-xs text-zinc-400 font-medium">Drag & drop chemical data / specs sheet here</span>
                      <span className="text-[10px] text-zinc-600 mt-1 font-mono uppercase tracking-wider">Accepts PDF, DOCX up to 12MB</span>
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3.5 rounded-xl text-xs font-display font-black uppercase tracking-widest transition cursor-pointer ${
                        theme === 'dark' ? 'bg-blue-500 hover:bg-blue-450 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'
                      }`}
                    >
                      Summarize syllabus document
                    </button>
                  </form>

                  <AnimatePresence>
                    {pdfResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className={`mt-4 p-4 rounded-xl text-xs font-sans leading-relaxed border whitespace-pre-wrap ${
                          theme === 'dark' ? 'bg-[#0a0a0f] border-blue-500/20 text-zinc-300' : 'bg-blue-50/50 border-blue-100 text-gray-800'
                        }`}
                      >
                        {pdfResult}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
