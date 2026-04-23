import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell
} from 'recharts';
import { 
  TrendingUp, Clock, Target, BrainCircuit, 
  AlertCircle, CheckCircle2, XCircle, Info, BookmarkPlus,
  Zap, BookOpen, LayoutDashboard, History
} from 'lucide-react';
import { SessionResult, DS_OPTIONS } from './QuestionPage';
import { useAuth, saveToErrorLog } from '../firebase';

interface AnalysisPageProps {
  result: SessionResult;
  onBack: () => void;
}

export const AnalysisPage: React.FC<AnalysisPageProps> = ({ result, onBack }) => {
  const { user } = useAuth();
  const { questions, userAnswers, timeSpent } = result;
  const [activeTab, setActiveTab] = useState<'overview' | 'review'>('overview');
  const [isSaving, setIsSaving] = useState<Record<string, boolean>>({});
  const [savedItems, setSavedItems] = useState<Record<string, boolean>>({});

  const handleSaveToErrorLog = async (q: any, answer: string) => {
    if (!user || isSaving[q.id] || savedItems[q.id]) return;
    
    setIsSaving(prev => ({ ...prev, [q.id]: true }));
    try {
      const success = await saveToErrorLog(user.uid, {
        text: typeof q.text === 'string' ? q.text : 'Complex Question Text',
        statements: q.statements?.map((s: any) => typeof s.text === 'string' ? s.text : 'Statement'),
        topic: q.concepts[0] || 'General',
        section: q.category,
        mistake: 'Review needed',
        correctAnswer: q.correctAnswer,
        selectedAnswer: answer
      });

      if (success) {
        setSavedItems(prev => ({ ...prev, [q.id]: true }));
      }
    } catch (error) {
      console.error('Failed to save to error log:', error);
    } finally {
      setIsSaving(prev => ({ ...prev, [q.id]: false }));
    }
  };

  // Section-wise analysis
  const sections = ['Verbal Reasoning', 'Quantitative Reasoning', 'Data Insights'];
  const sectionStats = sections.map(section => {
    const sectionQuestions = questions.filter(q => q.category === section);
    const correct = sectionQuestions.filter((q) => {
      const originalIdx = questions.indexOf(q);
      return userAnswers[originalIdx] === q.correctAnswer;
    }).length;
    const total = sectionQuestions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgTime = total > 0 ? Math.round(sectionQuestions.reduce((acc, q) => {
      const originalIdx = questions.indexOf(q);
      return acc + (timeSpent[originalIdx] || 0);
    }, 0) / total) : 0;

    return { name: section, correct, total, accuracy, avgTime };
  });

  // Topic-wise analysis
  const topics: Record<string, { correct: number, total: number }> = {};
  questions.forEach((q, idx) => {
    q.concepts.forEach(concept => {
      if (!topics[concept]) topics[concept] = { correct: 0, total: 0 };
      topics[concept].total++;
      if (userAnswers[idx] === q.correctAnswer) topics[concept].correct++;
    });
  });

  const topicData = Object.entries(topics).map(([name, stats]) => ({
    name,
    accuracy: Math.round((stats.correct / stats.total) * 100),
    full: 100
  })).sort((a, b) => b.accuracy - a.accuracy);

  // Time analysis
  const timeData = questions.map((q, idx) => ({
    name: `Q${idx + 1}`,
    time: timeSpent[idx] || 0,
    isCorrect: userAnswers[idx] === q.correctAnswer
  }));

  const avgTimeCorrect = timeData.filter(d => d.isCorrect).length > 0
    ? Math.round(timeData.filter(d => d.isCorrect).reduce((acc, d) => acc + d.time, 0) / timeData.filter(d => d.isCorrect).length)
    : 0;
  
  const avgTimeIncorrect = timeData.filter(d => !d.isCorrect).length > 0
    ? Math.round(timeData.filter(d => !d.isCorrect).reduce((acc, d) => acc + d.time, 0) / timeData.filter(d => !d.isCorrect).length)
    : 0;

  return (
    <main className="pt-24 pb-32 px-6 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-white tracking-tight uppercase">Performance Deep Dive</h2>
          <p className="text-secondary text-sm">Detailed feedback on your performance and mastery.</p>
        </div>
        
        <div className="flex bg-surface-container p-1 rounded-2xl border border-outline-variant/10">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'overview' ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20' : 'text-secondary hover:text-white'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('review')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'review' ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20' : 'text-secondary hover:text-white'}`}
          >
            <History className="w-4 h-4" /> Question Review
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' ? (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-12"
          >
            <div className="flex gap-4 justify-center md:justify-start">
              <div className="px-6 py-4 bg-surface-container rounded-2xl border border-outline-variant/10 text-center flex-1 md:flex-none">
                <p className="text-[10px] font-black tracking-widest text-secondary uppercase mb-1">Accuracy</p>
                <p className="text-2xl font-black text-white">
                  {Math.round((questions.filter((q, idx) => userAnswers[idx] === q.correctAnswer).length / questions.length) * 100)}%
                </p>
              </div>
              <div className="px-6 py-4 bg-surface-container rounded-2xl border border-outline-variant/10 text-center flex-1 md:flex-none">
                <p className="text-[10px] font-black tracking-widest text-secondary uppercase mb-1">Avg Time / Q</p>
                <p className="text-2xl font-black text-white">
                  {Math.round(questions.reduce((acc, _, idx) => acc + (timeSpent[idx] || 0), 0) / questions.length)}s
                </p>
              </div>
            </div>

            {/* Section Analysis */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sectionStats.map((stat, idx) => (
                <div 
                  key={stat.name}
                  className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 relative overflow-hidden"
                >
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black tracking-widest text-secondary uppercase">{stat.name}</span>
                      <TrendingUp className={`w-4 h-4 ${stat.accuracy > 70 ? 'text-accent-teal' : 'text-accent-amber'}`} />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <p className="text-3xl font-black text-white">{stat.accuracy}%</p>
                        <p className="text-xs text-secondary">{stat.correct}/{stat.total} Correct</p>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent-purple transition-all duration-1000" 
                          style={{ width: `${stat.accuracy}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-secondary" />
                        <span className="text-[10px] font-bold text-secondary uppercase">{stat.avgTime}s avg</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Time Analysis Chart */}
              <section className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black tracking-widest text-white uppercase">Time Distribution</h3>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-accent-teal" />
                      <span className="text-[10px] text-secondary font-bold uppercase">Correct</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="text-[10px] text-secondary font-bold uppercase">Incorrect</span>
                    </div>
                  </div>
                </div>

                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={timeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#ffffff20" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #ffffff10', borderRadius: '12px' }}
                        itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="time" radius={[4, 4, 0, 0]}>
                        {timeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.isCorrect ? '#00C49F' : '#EF4444'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black tracking-widest text-accent-teal uppercase mb-1">Avg Time Correct</p>
                    <p className="text-xl font-black text-white">{avgTimeCorrect}s</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black tracking-widest text-red-500 uppercase mb-1">Avg Time Incorrect</p>
                    <p className="text-xl font-black text-white">{avgTimeIncorrect}s</p>
                  </div>
                </div>
              </section>

              {/* Topic Breakdown */}
              <section className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 space-y-8">
                <h3 className="text-xs font-black tracking-widest text-white uppercase">Topic Proficiency</h3>
                
                <div className="space-y-6">
                  {topicData.map((topic) => (
                    <div key={topic.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-white">{topic.name}</span>
                        <span className={`text-xs font-black ${topic.accuracy > 70 ? 'text-accent-teal' : topic.accuracy > 40 ? 'text-accent-amber' : 'text-red-500'}`}>
                          {topic.accuracy}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${topic.accuracy}%` }}
                          className={`h-full ${topic.accuracy > 70 ? 'bg-accent-teal' : topic.accuracy > 40 ? 'bg-accent-amber' : 'bg-red-500'}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-accent-purple/5 border border-accent-purple/20 rounded-2xl flex gap-4">
                  <div className="p-3 bg-accent-purple/10 rounded-xl h-fit">
                    <BrainCircuit className="w-5 h-5 text-accent-purple" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-accent-purple uppercase mb-1">AI Recommendation</p>
                    <p className="text-secondary text-xs leading-relaxed">
                      Focus on <span className="text-white font-bold">{topicData[topicData.length - 1]?.name}</span>. 
                      Your accuracy here is {topicData[topicData.length - 1]?.accuracy}%, which is dragging down your {sectionStats.find(s => s.accuracy === Math.min(...sectionStats.map(ss => ss.accuracy)))?.name} score.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Useful Tools Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 space-y-6">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-accent-amber" />
                  <h3 className="text-xs font-black tracking-widest text-white uppercase">Quick Insights</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent-teal flex-shrink-0 mt-0.5" />
                    <span className="text-secondary">You are fastest in <span className="text-white font-bold">{sectionStats.sort((a, b) => a.avgTime - b.avgTime)[0].name}</span>.</span>
                  </li>
                  <li className="flex gap-3 text-sm">
                    <AlertCircle className="w-4 h-4 text-accent-amber flex-shrink-0 mt-0.5" />
                    <span className="text-secondary">You spent {Math.round(Math.max(...questions.map((_, idx) => timeSpent[idx] || 0)))}s on one question. Aim for &lt; 120s.</span>
                  </li>
                  <li className="flex gap-3 text-sm">
                    <Target className="w-4 h-4 text-accent-purple flex-shrink-0 mt-0.5" />
                    <span className="text-secondary">Consistency is high. Your accuracy didn't drop significantly as the session progressed.</span>
                  </li>
                </ul>
              </div>

              <div className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 space-y-6">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-accent-teal" />
                  <h3 className="text-xs font-black tracking-widest text-white uppercase">Next Steps</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <button 
                    onClick={() => setActiveTab('review')}
                    className="p-4 bg-white/5 rounded-xl border border-white/5 text-left hover:bg-white/10 transition-all group"
                  >
                    <p className="text-[10px] font-black text-accent-teal uppercase tracking-widest mb-1">Review Errors</p>
                    <p className="text-xs text-secondary group-hover:text-white transition-colors">Go back to questions you missed and study the explanations.</p>
                  </button>
                  <button className="p-4 bg-white/5 rounded-xl border border-white/5 text-left hover:bg-white/10 transition-all group invisible">
                    <p className="text-[10px] font-black text-accent-purple uppercase tracking-widest mb-1">Adaptive Drill</p>
                    <p className="text-xs text-secondary group-hover:text-white transition-colors">Generate a 5-question drill focused on your weakest topics.</p>
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {questions.map((q, idx) => {
              const userAnswer = userAnswers[idx];
              const isCorrect = userAnswer === q.correctAnswer;
              
              return (
                <div key={q.id} className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-accent-purple/10 text-accent-purple text-[8px] font-black tracking-widest uppercase rounded">Question {idx + 1}</span>
                      <span className="px-2 py-1 bg-white/5 text-secondary text-[8px] font-black tracking-widest uppercase rounded">{q.category}</span>
                    </div>
                    {isCorrect ? (
                      <div className="flex items-center gap-2 text-accent-teal">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Correct</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-500">
                        <XCircle className="w-5 h-5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Incorrect</span>
                      </div>
                    )}
                  </div>

                  <div className="text-lg font-bold text-white leading-relaxed">
                    {q.text}
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {(q.options || (q.type === 'Data Sufficiency' ? DS_OPTIONS : [])).map((opt) => {
                      const isUserChoice = opt.id === userAnswer;
                      const isCorrectChoice = opt.id === q.correctAnswer;
                      
                      let style = "bg-white/5 border-white/5 text-secondary";
                      if (isCorrectChoice) style = "bg-accent-teal/10 border-accent-teal text-accent-teal";
                      else if (isUserChoice && !isCorrectChoice) style = "bg-red-500/10 border-red-500 text-red-500";

                      return (
                        <div key={opt.id} className={`p-4 rounded-xl border flex items-center gap-4 ${style}`}>
                          <div className={`w-6 h-6 rounded flex items-center justify-center font-black text-xs ${isCorrectChoice || isUserChoice ? 'bg-current text-background' : 'bg-white/5'}`}>
                            {opt.id}
                          </div>
                          <span className="text-sm font-medium">{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-accent-purple">
                        <Info className="w-4 h-4" />
                        <span className="text-[10px] font-black tracking-widest uppercase">Explanation</span>
                      </div>
                      <button 
                        onClick={() => handleSaveToErrorLog(q, userAnswer)}
                        className={`text-[10px] font-black tracking-widest uppercase flex items-center gap-2 transition-all px-3 py-1.5 rounded-lg ${
                          savedItems[q.id] 
                            ? 'bg-accent-teal/10 text-accent-teal cursor-default' 
                            : 'text-secondary hover:text-white hover:bg-white/5 active:scale-95'
                        }`}
                        disabled={isSaving[q.id] || savedItems[q.id]}
                      >
                        {savedItems[q.id] ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Saved!
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="w-3.5 h-3.5" /> 
                            {isSaving[q.id] ? 'Saving...' : 'Add to Error Log'}
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-secondary text-sm leading-relaxed">{q.proTip}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
