import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Lock, ArrowRight, Lightbulb, ArrowLeft } from 'lucide-react';
import { Page } from '../types';

interface TodayPageProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  day: number;
}

export const TodayPage: React.FC<TodayPageProps> = ({ onNavigate, onBack, day }) => {
  const tasks = [
    { id: 1, title: 'Diagnostic Quiz: Number Properties', duration: '15 min', status: 'completed' },
    { id: 2, title: 'Concept Review: Data Sufficiency Strategies', duration: '30 min', status: 'active' },
    { id: 3, title: 'Practice Set: 10 Hard Quant Questions', duration: '45 min', status: 'locked' },
    { id: 4, title: 'Error Log Review', duration: '10 min', status: 'locked' },
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-3xl mx-auto space-y-8 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <span className="text-[10px] font-black tracking-[0.2em] text-accent-purple uppercase">Trajectory • Day {day}</span>
        <h2 className="text-4xl font-black text-white tracking-tight uppercase">Today's Sprint</h2>
        <p className="text-secondary text-sm">Complete these tasks to maintain your momentum.</p>
      </motion.div>

      <section className="space-y-4">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-2xl border transition-all ${
              task.status === 'active' 
                ? 'bg-surface-container border-accent-purple shadow-lg shadow-accent-purple/10' 
                : 'bg-surface-container-low border-outline-variant/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={
                  task.status === 'completed' ? 'text-accent-teal' :
                  task.status === 'active' ? 'text-accent-purple' :
                  'text-white/10'
                }>
                  {task.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> :
                   task.status === 'active' ? <Circle className="w-6 h-6 stroke-[3px]" /> :
                   <Lock className="w-6 h-6" />}
                </div>
                <div className="space-y-1">
                  <h4 className={`font-bold leading-none ${task.status === 'completed' ? 'text-secondary line-through' : 'text-white'}`}>
                    {task.title}
                  </h4>
                  <p className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase">{task.duration}</p>
                </div>
              </div>
              {task.status === 'active' && (
                <span className="px-2 py-1 bg-accent-purple/10 text-accent-purple text-[8px] font-black tracking-widest uppercase rounded">Active</span>
              )}
            </div>
          </motion.div>
        ))}
      </section>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-6 bg-accent-amber/5 border border-accent-amber/20 rounded-2xl flex gap-4"
      >
        <div className="p-3 bg-accent-amber/10 rounded-xl h-fit">
          <Lightbulb className="w-5 h-5 text-accent-amber" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-black tracking-[0.2em] text-accent-amber uppercase">Daily Insight</p>
          <p className="text-secondary text-xs leading-relaxed">
            In Data Sufficiency, don't solve for the value. Focus on whether the information provided is enough to reach a single, unique answer.
          </p>
        </div>
      </motion.div>

      <button
        onClick={() => onNavigate('question')}
        className="w-full py-5 bg-white text-background font-black tracking-widest uppercase rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
      >
        Continue Practice <ArrowRight className="w-5 h-5" />
      </button>
    </main>
  );
};
