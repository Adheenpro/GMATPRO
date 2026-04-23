import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, AlertCircle, ArrowRight, Target, Zap, Flame, Loader2 } from 'lucide-react';
import { useAuth, getUserSessions } from '../firebase';

export const ProgressPage: React.FC = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = getUserSessions(user.uid, (data) => {
      setSessions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const practiceScores = sessions.slice(0, 6).reverse().map(s => s.accuracy * 8); // Mocking GMAT score from accuracy
  const maxScore = 805;

  const overallAccuracy = sessions.length > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + s.accuracy, 0) / sessions.length)
    : 0;

  const sectionAccuracy = [
    { name: 'Overall', accuracy: overallAccuracy, color: 'bg-accent-teal' },
    { name: 'Last Session', accuracy: sessions[0]?.accuracy || 0, color: 'bg-accent-purple' },
    { name: 'Target', accuracy: 90, color: 'bg-accent-amber' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-accent-purple animate-spin" />
      </div>
    );
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-5xl mx-auto space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="text-4xl font-black text-white tracking-tight uppercase">Performance Analysis</h2>
        <p className="text-secondary text-sm">Data-driven insights into your study trajectory.</p>
      </motion.div>

      {/* Practice Scores Bar Chart */}
      <section className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <TrendingUp className="w-6 h-6" />
            <h3 className="text-sm font-black tracking-[0.2em] uppercase">Practice Test Scores</h3>
          </div>
          <span className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase">Last 6 Tests</span>
        </div>

        <div className="h-48 flex items-end justify-between gap-2 px-4">
          {practiceScores.map((score, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
              <div className="relative w-full flex flex-col items-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(score / maxScore) * 100}%` }}
                  transition={{ delay: i * 0.1, duration: 1 }}
                  className="w-full bg-accent-purple/20 border-t-2 border-accent-purple rounded-t-lg group-hover:bg-accent-purple/40 transition-all"
                />
                <span className="absolute -top-6 text-[10px] font-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {score}
                </span>
              </div>
              <span className="text-[8px] font-black text-secondary uppercase">T{i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Accuracy Bars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sectionAccuracy.map((section, i) => (
          <motion.div
            key={section.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-black tracking-[0.2em] text-white uppercase">{section.name}</h4>
              <span className="text-xl font-black text-white leading-none">{section.accuracy}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${section.accuracy}%` }}
                transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                className={`h-full ${section.color}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Needs Attention Card */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="p-8 bg-surface-container-low rounded-3xl border border-red-500/30 border-l-8 border-l-red-500 relative overflow-hidden"
      >
        <div className="flex items-start gap-6">
          <div className="p-4 bg-red-500/10 rounded-2xl h-fit">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <div className="space-y-6 flex-grow">
            <div className="space-y-2">
              <h3 className="text-sm font-black tracking-widest text-red-500 uppercase">Needs Attention</h3>
              <p className="text-white text-2xl font-black leading-tight">
                {sessions.length < 3 ? 'Insufficient Data' : 'Consistency Check'}
              </p>
              <p className="text-secondary text-sm leading-relaxed max-w-xl">
                {sessions.length < 3 
                  ? 'Complete at least 3 sessions to unlock deep performance insights and topic-specific recommendations.'
                  : `Your accuracy has been ${overallAccuracy}% over ${sessions.length} sessions. Focus on maintaining a steady pace of < 2 minutes per question.`}
              </p>
            </div>

            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 text-red-500 text-[10px] font-black tracking-widest uppercase hover:gap-4 transition-all"
            >
              {sessions.length < 3 ? 'Start Practice' : 'Start Remedial Drill'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 flex items-center gap-4">
          <div className="p-3 bg-accent-teal/10 rounded-xl">
            <Target className="w-5 h-5 text-accent-teal" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase">Projected GMAT</p>
            <p className="text-2xl font-black text-white leading-none">
              {overallAccuracy > 0 ? `${Math.max(205, overallAccuracy * 8 - 20)} - ${Math.min(805, overallAccuracy * 8 + 20)}` : '---'}
            </p>
          </div>
        </div>
        <div className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 flex items-center gap-4">
          <div className="p-3 bg-accent-purple/10 rounded-xl">
            <Zap className="w-5 h-5 text-accent-purple" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase">Total XP</p>
            <p className="text-2xl font-black text-white leading-none">{sessions.reduce((acc, s) => acc + (s.xpEarned || 0), 0)}</p>
          </div>
        </div>
        <div className="bg-surface-container p-6 rounded-3xl border border-outline-variant/10 flex items-center gap-4">
          <div className="p-3 bg-accent-amber/10 rounded-xl">
            <Flame className="w-5 h-5 text-accent-amber" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black tracking-[0.2em] text-secondary uppercase">Avg Time / Q</p>
            <p className="text-2xl font-black text-white leading-none">
              {sessions.length > 0 
                ? `${Math.round(sessions.reduce((acc, s) => acc + (s.timeSpent / s.questionCount), 0) / sessions.length)}s`
                : '---'}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
