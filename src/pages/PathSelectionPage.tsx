import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Zap, Target, ArrowRight, Star, ArrowLeft } from 'lucide-react';
import { Page } from '../types';

interface PathSelectionPageProps {
  onSelectPath: (pathId: string) => void;
  onBack: () => void;
}

export const PathSelectionPage: React.FC<PathSelectionPageProps> = ({ onSelectPath, onBack }) => {
  const paths = [
    {
      id: 'standard',
      title: 'Daily Adaptive Practice',
      description: 'The balanced approach to GMAT mastery. Focused daily sprints covering all core sections.',
      icon: <BookOpen className="w-8 h-8 text-white" />,
      tag: 'RECOMMENDED',
      color: 'bg-surface-container-high',
      accent: 'border-accent-teal/30',
      tagColor: 'bg-accent-teal',
      phaseBreakdown: 'Daily Mixed Quant, Verbal and DI'
    },
    {
      id: 'ultimate',
      title: 'Personalised Plan',
      description: 'The high-intensity, elite-level curriculum designed for peak performance and 805+ targets.',
      icon: <Zap className="w-8 h-8 text-white" />,
      tag: 'ELITE',
      color: 'bg-surface-container-highest',
      accent: 'border-accent-amber/30',
      tagColor: 'bg-accent-amber',
      phaseBreakdown: '5 Days Diagnostic • 20 Days Intensive • 5 Days Peak'
    },
    {
      id: 'extended',
      title: '90-Day Mastery',
      description: 'A deep dive into every sub-topic. Ideal for those starting from basics.',
      icon: <Target className="w-8 h-8 text-white/40" />,
      tag: 'COMING SOON',
      color: 'bg-surface-container-low opacity-40 grayscale pointer-events-none',
      accent: 'border-white/5',
      tagColor: 'bg-surface-container-highest',
      phaseBreakdown: '30 Days Foundational • 30 Days Advanced • 30 Days Mastery'
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-6xl mx-auto relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase mb-4">
          Choose Your Path
        </h2>
        <p className="text-secondary text-lg max-w-2xl mx-auto">
          Select the trajectory that matches your ambition. Both paths are engineered for momentum.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paths.map((path, index) => (
          <motion.button
            key={path.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectPath(path.id)}
            className={`group relative flex flex-col text-left p-8 rounded-3xl border ${path.accent} ${path.color} hover:scale-[1.02] transition-all duration-500 shadow-2xl overflow-hidden`}
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-white/10 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-8">
              <div className="p-4 bg-white/10 rounded-2xl">
                {path.icon}
              </div>
              <span className={`px-3 py-1 ${path.tagColor} text-white text-[10px] font-black tracking-widest uppercase rounded-full`}>
                {path.tag}
              </span>
            </div>

            <h3 className="text-2xl font-black text-white tracking-tight mb-4 leading-tight">
              {path.title}
            </h3>
            
            <p className="text-secondary text-sm leading-relaxed mb-6 flex-grow">
              {path.description}
            </p>

            <div className="mb-8 p-4 bg-black/20 rounded-xl border border-white/5">
              <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-2">Phase Breakdown</p>
              <p className="text-xs font-bold text-white/80">{path.phaseBreakdown}</p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">
                Select Trajectory
              </span>
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-2 transition-transform" />
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-surface-container rounded-full border border-outline-variant/10">
          <Target className="w-4 h-4 text-secondary" />
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">
            You can switch paths anytime from settings
          </span>
        </div>
      </motion.div>
    </main>
  );
};
