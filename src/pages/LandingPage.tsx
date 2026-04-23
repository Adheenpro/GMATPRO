import React from 'react';
import { motion } from 'motion/react';
import { Zap, ArrowRight, LogIn, UserPlus, UserCircle } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onLogin: () => void;
  onSignUp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, onLogin, onSignUp }) => {
  return (
    <main className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-32 overflow-hidden bg-[#050505]">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent-purple/5 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl text-center space-y-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative group select-none cursor-default"
            >
              <div className="flex items-baseline font-black tracking-tighter text-6xl md:text-8xl lg:text-9xl leading-none italic">
                <div className="relative mr-[0.02em]">
                  <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]">G</span>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute -bottom-[0.05em] left-0 h-[0.12em] bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.6)]"
                  />
                </div>
                <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]">MAT</span>
                <span className="text-red-600 ml-[0.02em] drop-shadow-[0_0_40px_rgba(220,38,38,0.4)]">Pro</span>
              </div>
              <div className="absolute -top-2 -right-6 md:-top-4 md:-right-10">
                <div className="relative">
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-red-600 rounded-full animate-ping absolute inset-0"></div>
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-red-600 rounded-full relative z-10 shadow-[0_0_15px_rgba(220,38,38,0.8)]"></div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
            <button 
              onClick={onSignUp}
              className="group relative w-full sm:w-72 px-10 py-7 bg-white text-black font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(255,255,255,0.1)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <UserPlus className="w-5 h-5" />
              <span>Sign Up</span>
            </button>

            <button 
              onClick={onLogin}
              className="group relative w-full sm:w-72 px-10 py-7 bg-transparent text-white font-black uppercase tracking-[0.2em] rounded-full border-2 border-white/10 hover:border-white/30 hover:bg-white/5 active:scale-95 transition-all flex items-center justify-center gap-3 overflow-hidden"
            >
              <LogIn className="w-5 h-5" />
              <span>Log In</span>
            </button>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={onStart}
              className="flex items-center gap-3 text-secondary hover:text-white transition-all text-[10px] font-black uppercase tracking-[0.3em] group py-4 px-8 rounded-full hover:bg-white/5"
            >
              <UserCircle className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all" />
              <span>Guest Experience</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-24 max-w-6xl mx-auto">
          <div className="md:col-span-8 aspect-[16/9] bg-surface-container-low rounded-3xl overflow-hidden group relative border border-white/5 shadow-2xl">
            <img 
              className="w-full h-full object-cover opacity-40 grayscale group-hover:scale-110 group-hover:opacity-60 transition-all duration-1000" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVZHF-RXCIhgUvxUbIweTcsnpwzEssGXvRhTFgc2GIH4IiJJzm99SBFbC47zt4kJTmQ2EMwa13e_vpNfmDPaK1UBy9ryGknlU8aptFIna0-FPJRT-CTO_f5rBQ2okmoKBPT48voK_cWppK9cBXwb7Lq_e8RRzTUThQvIdI4VKGgyClfa-DXjtQyoVhNDU9ZsaYV3WyRs5k7TFkFQj9YIqlFMV6_bZCKKJzblwa9-8gukHYpxmJuWbHF1j8zbb7bjpkLMCoMfbnXLY"
              alt="Precision"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-left space-y-2">
              <p className="text-[10px] font-black tracking-[0.4em] text-red-600 uppercase">Engineered Precision</p>
              <h3 className="text-3xl font-black text-white tracking-tight italic">Adaptive Algorithms</h3>
            </div>
          </div>
          
          <div className="md:col-span-4 grid grid-rows-2 gap-6">
            <div className="bg-surface-container rounded-3xl p-8 flex flex-col justify-between text-left border border-white/5 hover:border-white/10 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="space-y-2">
                <h4 className="text-white font-black text-xl italic">Predictive Scoring</h4>
                <p className="text-secondary text-xs leading-relaxed">Real-time gap analysis and trajectory mapping for the 805 peak.</p>
              </div>
            </div>
            
            <div className="bg-surface-container-highest/10 backdrop-blur-xl rounded-3xl p-8 flex flex-col justify-center space-y-6 border border-white/5">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-surface-container-high border-4 border-black flex items-center justify-center overflow-hidden shadow-xl">
                    <img 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                      src={`https://picsum.photos/seed/elite${i}/100/100`} 
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-black border-4 border-black shadow-xl shadow-red-600/20">
                  +1.2k
                </div>
              </div>
              <p className="text-[10px] font-black tracking-[0.3em] uppercase text-white/60">Join the Elite cohort</p>
            </div>
          </div>
        </div>

        <div className="pt-16 space-y-4">
          <p className="max-w-2xl mx-auto text-secondary text-xl md:text-2xl font-light leading-relaxed tracking-wide">
            The Most Advanced <span className="text-white font-medium">GMAT Focus Prep</span>
          </p>
          <p className="text-red-600 font-black tracking-[0.5em] uppercase text-[10px]">Engineered for high-performance minds</p>
        </div>
      </div>
    </main>
  );
};
