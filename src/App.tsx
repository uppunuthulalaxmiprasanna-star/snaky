import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { motion } from 'motion/react';
import { Music, Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div id="app-root" className="min-h-screen bg-[#050505] text-white selection:bg-[#00f7ff]/30 relative overflow-hidden font-sans">
      {/* Background Atmosphere */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, #ff00ff11 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, #00f7ff11 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, #000 0%, transparent 100%)
          `
        }}
      />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Header */}
      <header className="relative z-10 px-8 py-6 flex justify-between items-center bg-black/40 backdrop-blur-sm border-bottom border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#00f7ff] rounded-xl flex items-center justify-center shadow-[0_0_15px_#00f7ffcc]">
            <Gamepad2 className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase">Neon Beats</h1>
            <p className="text-[10px] text-[#00f7ff] uppercase tracking-widest font-mono">Sync Your Rhythm</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-white/50 uppercase tracking-widest font-mono">
            <Music size={14} className="text-[#ff00ff]" />
            AI Radio Active
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12 pb-32">
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center lg:items-start">
          {/* Game Window */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex-1 w-full flex justify-center"
          >
            <SnakeGame />
          </motion.section>

          {/* Info Panel / Sidebar (Desktop) */}
          <motion.aside 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-80 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#ff00ff] mb-4">Command Center</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between items-center text-white/60">
                  <span>Arrow Keys</span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[10px]">Move</span>
                </li>
                <li className="flex justify-between items-center text-white/60">
                  <span>Spacebar</span>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-[10px]">Pause</span>
                </li>
                <li className="flex justify-between items-center text-white/60">
                  <span>Objective</span>
                  <span className="px-2 py-0.5 rounded bg-transparent text-[#00f7ff] font-mono text-[10px]">Collect Neon</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl group overflow-hidden relative">
               <div className="absolute inset-0 bg-[#00f7ff] opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
               <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#00f7ff] mb-4">Session Analytics</h2>
               <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-[10px] text-white/40 uppercase font-mono">BPM Range</p>
                    <p className="text-xl font-mono">124 - 128</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-white/40 uppercase font-mono">Rhythm Sync</p>
                    <p className="text-xl font-mono text-[#00f7ff]">98%</p>
                  </div>
               </div>
            </div>
          </motion.aside>
        </div>
      </main>

      {/* Music Player Footer */}
      <MusicPlayer />

      {/* Styles for Neon Glow */}
      <style>{`
        .glow-text {
          text-shadow: 0 0 10px currentColor;
        }
        @keyframes flow {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

