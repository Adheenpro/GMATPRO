import React, { useEffect, useState } from 'react';
import { Zap, CalendarDays, Flame, Target, BrainCircuit, BarChart3, ArrowRight } from 'lucide-react';
import { Page, TrackId } from '../types';
import { useAuth, getUserSessions } from '../firebase';
import { motion } from 'motion/react';

interface DashboardPageProps {
  onNavigate: (page: Page, category?: string | null) => void;
  trackId?: TrackId;
  day?: number;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, day = 1 }) => {
  const { user, userData } = useAuth();
  const [sessions, setSessions] = useState<any[]>([]);
  
  useEffect(() => {
    if (user) {
      const unsubscribe = getUserSessions(user.uid, (data) => {
        setSessions(data);
      });
      return () => unsubscribe();
    }
  }, [user]);

  // Calculate dynamic stats
  const totalQuestions = sessions.reduce((acc, s) => acc + (s.questionCount || 0), 0);
  const avgAccuracy = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.accuracy || 0), 0) / sessions.length)
    : 0;
  
  // Projected GMAT score logic (simplified)
  // Base 200 + (accuracy * 6)
  const projectedScore = sessions.length > 0 ? 200 + Math.round(avgAccuracy * 6.05) : 0;

  const stats = [
    { label: 'Practice Score', value: projectedScore > 0 ? projectedScore.toString() : '---', icon: <Target className="w-4 h-4" />, color: 'text-accent-purple' },
    { label: 'Questions Done', value: totalQuestions.toString(), icon: <Zap className="w-4 h-4" />, color: 'text-accent-teal' },
    { label: 'Streak', value: `${userData?.streak ?? 0} Days`, icon: <Flame className="w-4 h-4" />, color: 'text-accent-amber' },
    { label: 'Total XP', value: (userData?.xp || 0).toString(), icon: <BarChart3 className="w-4 h-4" />, color: 'text-red-400' },
  ];

  // Calendar data based on actual performance
  const calendarDays = Array.from({ length: 30 }).map((_, i) => {
    const dayNum = i + 1;
    const daySessions = sessions.filter(s => s.day === dayNum);
    const isCompleted = daySessions.length > 0;
    const avgDayAccuracy = isCompleted 
      ? daySessions.reduce((acc, s) => acc + (s.accuracy || 0), 0) / daySessions.length 
      : 0;

    let status: 'done' | 'today' | 'test' | 'gmat' | 'locked' | 'struggling' | 'mastered' = 'locked';
    
    if (dayNum === day) {
      status = 'today';
    } else if (isCompleted) {
      if (avgDayAccuracy >= 85) status = 'mastered';
      else if (avgDayAccuracy < 60) status = 'struggling';
      else status = 'done';
    } else if ([7, 14, 21, 28].includes(dayNum)) {
      status = 'test';
    } else if (dayNum === 30) {
      status = 'gmat';
    }

    return { dayNum, status, accuracy: avgDayAccuracy };
  });

  const progress = (day / 30) * 100;

  const proTips = [
    "In Data Sufficiency, don't solve for the value. Focus on whether the information provided is enough to reach a single, unique answer.",
    "For Critical Reasoning, identify the conclusion first. Most wrong answers distract you from the main point.",
    "Number Properties: Always consider zero, one, and negative numbers when testing cases.",
    "Reading Comprehension: Focus on the author's tone and purpose, not just the facts.",
    "Time Management: If you're stuck for more than 2 minutes on a Quant question, make an educated guess and move on."
  ];
  const dailyTip = proTips[day % proTips.length];

  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-8">
      {/* Top Section: Progress Ring & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Progress Card */}
        <section className="lg:col-span-4 bg-surface-container p-8 rounded-3xl border border-outline-variant/10 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative w-48 h-48 mb-6">
            {/* Progress Ring SVG */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-white/5"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={552.9}
                strokeDashoffset={552.9 - (552.9 * progress) / 100}
                className="text-accent-purple transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
              <span className="text-4xl font-black text-white leading-none">Day {day}</span>
              <span className="text-[10px] font-black tracking-[0.3em] text-secondary uppercase mt-1">of 30</span>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('today')}
            className="w-full py-4 bg-accent-purple text-white text-xs font-black tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent-purple/20"
          >
            Continue Today <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* Stats Grid */}
        <section className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 flex flex-col justify-between"
            >
              <div className={`p-3 rounded-xl bg-white/5 w-fit ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase mb-1.5">{stat.label}</p>
                <p className="text-2xl font-black text-white leading-none">{stat.value}</p>
              </div>
            </motion.div>
          ))}
          
          {/* Pro Tip Card */}
          <div className="col-span-2 md:col-span-4 bg-accent-amber/5 border border-accent-amber/20 p-8 rounded-3xl flex gap-6 items-start">
            <div className="p-4 bg-accent-amber/10 rounded-2xl">
              <BrainCircuit className="w-6 h-6 text-accent-amber" />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black tracking-[0.2em] text-accent-amber uppercase">Elite Insight</p>
              <p className="text-white font-bold leading-relaxed text-sm md:text-base">{dailyTip}</p>
            </div>
          </div>
        </section>
      </div>

      {/* Calendar Grid */}
      <section className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black text-white tracking-tight uppercase">Adaptive Practice Trajectory</h3>
            <p className="text-secondary text-xs">Your roadmap to the 805 peak.</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-teal" />
              <span className="text-[10px] font-bold text-secondary uppercase">Done</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              <span className="text-[10px] font-bold text-secondary uppercase">Mastered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-[10px] font-bold text-secondary uppercase">Review</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-purple" />
              <span className="text-[10px] font-bold text-secondary uppercase">Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-amber" />
              <span className="text-[10px] font-bold text-secondary uppercase">Test</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
          {calendarDays.map((c) => (
            <div
              key={c.dayNum}
              className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all relative group ${
                c.status === 'mastered' ? 'bg-white/10 border-white/40 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' :
                c.status === 'struggling' ? 'bg-red-500/10 border-red-500/40 text-red-500' :
                c.status === 'done' ? 'bg-accent-teal/10 border-accent-teal/30 text-accent-teal' :
                c.status === 'today' ? 'bg-accent-purple border-accent-purple text-white shadow-lg shadow-accent-purple/20 scale-110 z-10' :
                c.status === 'test' ? 'bg-accent-amber/10 border-accent-amber/30 text-accent-amber' :
                c.status === 'gmat' ? 'bg-accent-purple/20 border-accent-purple/50 text-accent-purple border-dashed' :
                'bg-surface-container-low border-outline-variant/5 text-white/20'
              }`}
            >
              <span className="text-xs font-black">{c.dayNum}</span>
              {c.status === 'gmat' && <Target className="w-3 h-3 mt-1" />}
              {c.accuracy > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-surface-container border border-outline-variant/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <span className="text-[6px] font-black text-white">{Math.round(c.accuracy)}%</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
