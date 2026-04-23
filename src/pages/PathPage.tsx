import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Lock, ArrowUpRight, BrainCircuit, BookOpen, Trophy, BarChart3, Gavel, Play, ArrowRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { Page, TrackId } from '../types';

interface PathPageProps {
  onNavigate: (page: Page) => void;
  onSelectDay: (day: number) => void;
  currentDay?: number;
}

const PATH_DATA = {
  gmat: {
    title: "Daily Adaptive Practice Path",
    units: [
      { id: '1', title: "Day 1", description: "Mixed Practice: Quant, Verbal, and Data Insights (Foundations)." },
      { id: '2', title: "Day 2", description: "Mixed Practice: Quant, Verbal, and Data Insights (Core Concepts)." },
      { id: '3', title: "Day 3", description: "Mixed Practice: Quant, Verbal, and Data Insights (Comprehensive Review)." },
      { id: '4', title: "Day 4", description: "Mixed Practice: Quant, Verbal, and Data Insights (Logical Reasoning)." },
      { id: '5', title: "Day 5", description: "Mixed Practice: Quant, Verbal, and Data Insights (Data Sufficiency)." },
      { id: '6', title: "Day 6", description: "Mixed Practice: Quant, Verbal, and Data Insights (Data Analysis)." },
      { id: '7', title: "Day 7", description: "Mixed Practice: Quant, Verbal, and Data Insights (Geometry & Algebra)." },
      { id: '8', title: "Day 8", description: "Mixed Practice: Quant, Verbal, and Data Insights (Advanced Algebra)." },
      { id: '9', title: "Day 9", description: "Mixed Practice: Quant, Verbal, and Data Insights (Advanced Arithmetic)." },
      { id: '10', title: "Day 10", description: "Mixed Practice: Quant, Verbal, and Data Insights (Argument Analysis)." },
      { id: '11', title: "Day 11", description: "Mixed Practice: Quant, Verbal, and Data Insights (Main Idea & Purpose)." },
      { id: '12', title: "Day 12", description: "Mixed Practice: Quant, Verbal, and Data Insights (Number Properties)." },
      { id: '13', title: "Day 13", description: "Mixed Practice: Quant, Verbal, and Data Insights (Multi-Source Reasoning)." },
      { id: '14', title: "Day 14", description: "Mixed Practice: Quant, Verbal, and Data Insights (Probability & Counting)." },
      { id: '15', title: "Day 15", description: "Mixed Practice: Quant, Verbal, and Data Insights (Statistics & Data)." },
      { id: '16', title: "Day 16", description: "Mixed Practice: Quant, Verbal, and Data Insights (Inference & Conclusion)." },
      { id: '17', title: "Day 17", description: "Mixed Practice: Quant, Verbal, and Data Insights (Detail & Inference)." },
      { id: '18', title: "Day 18", description: "Mixed Practice: Quant, Verbal, and Data Insights (Algebra & Inequalities)." },
      { id: '19', title: "Day 19", description: "Mixed Practice: Quant, Verbal, and Data Insights (Table & Graphics)." },
      { id: '20', title: "Day 20", description: "Mixed Practice: Quant, Verbal, and Data Insights (Mid-Path Mastery)." },
      { id: '21', title: "Day 21", description: "Mixed Practice: Quant, Verbal, and Data Insights (Advanced DS)." },
      { id: '22', title: "Day 22", description: "Mixed Practice: Quant, Verbal, and Data Insights (Advanced CR)." },
      { id: '23', title: "Day 23", description: "Mixed Practice: Quant, Verbal, and Data Insights (Advanced RC)." },
      { id: '24', title: "Day 24", description: "Mixed Practice: Quant, Verbal, and Data Insights (Two-Part Analysis)." },
      { id: '25', title: "Day 25", description: "Mixed Practice: Quant, Verbal, and Data Insights (Rate & Work)." },
      { id: '26', title: "Day 26", description: "Mixed Practice: Quant, Verbal, and Data Insights (Mixture & Interest)." },
      { id: '27', title: "Day 27", description: "Mixed Practice: Quant, Verbal, and Data Insights (Logical Fallacies)." },
      { id: '28', title: "Day 28", description: "Mixed Practice: Quant, Verbal, and Data Insights (Integrated Strategy)." },
      { id: '29', title: "Day 29", description: "Mixed Practice: Quant, Verbal, and Data Insights (Mock Strategy)." },
      { id: '30', title: "Day 30", description: "Mixed Practice: Quant, Verbal, and Data Insights (Final Mastery)." },
    ]
  }
};

export const PathPage: React.FC<PathPageProps> = ({ onNavigate, onSelectDay, currentDay = 1 }) => {
  const [confirmDay, setConfirmDay] = React.useState<number | null>(null);
  const data = PATH_DATA.gmat;
  const progressPercent = Math.round(((currentDay - 1) / 30) * 100);

  const handleDayClick = (day: number) => {
    setConfirmDay(day);
  };

  const confirmStart = () => {
    if (confirmDay !== null) {
      onSelectDay(confirmDay);
      setConfirmDay(null);
    }
  };

  return (
    <main className="pt-24 pb-32 px-6 min-h-screen max-w-2xl mx-auto">
      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmDay !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDay(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-accent-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent-purple/20">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Ready to start Day {confirmDay}?</h3>
              <p className="text-secondary text-sm mb-8 leading-relaxed">
                {PATH_DATA.gmat.units.find(u => parseInt(u.id) === confirmDay)?.description || 'Continue your GMAT Focus journey with today\'s scheduled practice.'}
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={confirmStart}
                  className="w-full bg-white text-background py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  Start Session <Play className="w-4 h-4 fill-current" />
                </button>
                <button 
                  onClick={() => setConfirmDay(null)}
                  className="w-full bg-surface-container-highest/30 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-surface-bright transition-all"
                >
                  Maybe Later
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Current Path</span>
        <h2 className="text-4xl font-extrabold tracking-tight text-white mt-2 leading-tight">{data.title}</h2>
        <div className="mt-6 flex items-center gap-4">
          <div className="h-1 flex-1 bg-surface-container rounded-full overflow-hidden">
            <div className="h-full bg-white transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <span className="text-xs font-bold font-mono uppercase">{progressPercent}% COMPLETE</span>
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-16 py-8">
        {/* Vertical Line */}
        <div className="absolute top-0 bottom-0 w-1 bg-surface-container-highest/30 rounded-full left-1/2 -translate-x-1/2 z-0"></div>

        {data.units.map((unit) => {
          const unitDay = parseInt(unit.id);
          const status = unitDay < currentDay ? 'completed' : unitDay === currentDay ? 'active' : 'locked';
          
          return (
            <div 
              key={unit.id} 
              onClick={() => handleDayClick(unitDay)}
              className={`relative z-10 flex flex-col items-center cursor-pointer group`}
            >
              {status === 'active' && (
                <div className="absolute -inset-4 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
              )}
              
              <div 
                className={`
                  ${status === 'active' ? 'w-24 h-24 bg-white' : 'w-16 h-16 bg-surface-container-high'}
                  rounded-full flex flex-col items-center justify-center border-4 border-background transition-all 
                  group-hover:scale-105
                  shadow-[0_0_40px_rgba(255,255,255,0.05)]
                  ${status === 'locked' ? 'opacity-60' : ''}
                `}
              >
                {status === 'completed' && <CheckCircle2 className="w-8 h-8 text-white fill-white/10" />}
                {status === 'active' && (
                  <>
                    <span className="text-[10px] font-black tracking-[0.2em] text-background uppercase mb-1">Day {unit.id}</span>
                    <div className="flex items-center gap-1 text-background">
                      <span className="text-base font-black">START</span>
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                  </>
                )}
                {status === 'locked' && <Lock className="w-6 h-6 text-secondary" />}
              </div>

              <div className="mt-4 text-center">
                {status !== 'active' && <span className="block text-[10px] font-bold tracking-widest text-secondary uppercase">Day {unit.id}</span>}
                <h3 className={`${status === 'active' ? 'text-xl' : 'text-sm'} font-bold text-white tracking-tight mt-1 group-hover:text-white transition-colors`}>
                  {unit.title}
                </h3>
                {unit.description && (
                  <p className="text-sm text-secondary mt-1 max-w-[240px] group-hover:text-secondary/80 transition-colors">{unit.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
