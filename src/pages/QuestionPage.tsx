import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, ArrowRight, CheckCircle2, XCircle, BookmarkPlus, Info, Edit3, Loader2, Check, Pause, Play, ArrowLeft, Trophy, BarChart3 } from 'lucide-react';
import { useAuth, saveToErrorLog } from '../firebase';
import { GMAT_QUESTIONS, Question } from '../data/questions';

interface QuestionPageProps {
  onNavigate: (result: SessionResult) => void;
  onBack: () => void;
  day: number;
}

export interface SessionResult {
  questions: Question[];
  userAnswers: Record<number, string>;
  timeSpent: Record<number, number>; // seconds per question
}

export const DS_OPTIONS = [
  { id: 'A', text: 'Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.' },
  { id: 'B', text: 'Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.' },
  { id: 'C', text: 'BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.' },
  { id: 'D', text: 'EACH statement ALONE is sufficient.' },
  { id: 'E', text: 'Statements (1) and (2) TOGETHER are NOT sufficient.' }
];

export const QuestionPage: React.FC<QuestionPageProps> = ({ onNavigate, onBack, day }) => {
  const { user } = useAuth();
  const [questionsForDay, setQuestionsForDay] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [timeSpent, setTimeSpent] = useState<Record<number, number>>({});
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [isPaused, setIsPaused] = useState(false);
  const [scratchpad, setScratchpad] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isNavigatingToAnalysis, setIsNavigatingToAnalysis] = useState(false);

  const handleExit = () => {
    onBack();
  };

  useEffect(() => {
    const loadQuestions = () => {
      setLoading(true);
      const filtered = GMAT_QUESTIONS.filter(q => q.day === day);
      setQuestionsForDay(filtered);
      setCurrentQuestionIndex(0);
      setLoading(false);
    };

    loadQuestions();
  }, [day]);

  const question = questionsForDay[currentQuestionIndex];

  useEffect(() => {
    if (timeLeft > 0 && !isSessionComplete && !loading && !isPaused) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
        setTimeSpent(prev => ({
          ...prev,
          [currentQuestionIndex]: (prev[currentQuestionIndex] || 0) + 1
        }));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, isSessionComplete, loading, isPaused, currentQuestionIndex]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timerColor = timeLeft < 30 ? 'text-red-500' : 'text-accent-amber';

  const handleAnswer = (id: string) => {
    if (isPaused || isSessionComplete) return;
    setSelectedAnswer(id);
  };

  const handleNextQuestion = () => {
    if (!selectedAnswer) return;

    // Store the answer
    setUserAnswers(prev => ({ ...prev, [currentQuestionIndex]: selectedAnswer }));

    if (currentQuestionIndex < questionsForDay.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setTimeLeft(120);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsSessionComplete(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveToErrorLog = async (q: Question, answer: string) => {
    if (!user || isSaving) return;
    
    setIsSaving(true);
    try {
      await saveToErrorLog(user.uid, {
        text: typeof q.text === 'string' ? q.text : 'Complex Question Text',
        statements: q.statements?.map(s => typeof s.text === 'string' ? s.text : 'Statement'),
        topic: q.concepts[0] || 'General',
        section: q.category,
        mistake: 'Review needed',
        correctAnswer: q.correctAnswer,
        selectedAnswer: answer
      });
      // We'll use a local state for each question in the summary if needed, 
      // but for now let's just show a global success or handle it per-item.
      // To keep it simple, let's just alert or change button text if we had a per-item state.
    } catch (error) {
      console.error('Failed to save to error log:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Loader2 className="w-12 h-12 text-accent-purple animate-spin" />
        <p className="text-secondary text-xs font-black tracking-widest uppercase animate-pulse">
          Preparing your practice session...
        </p>
      </div>
    );
  }

  if (!question && !isSessionComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <p className="text-secondary text-xs font-black tracking-widest uppercase">
          No questions found for Day {day}.
        </p>
        <button 
          onClick={handleExit}
          className="px-6 py-3 bg-accent-purple text-white text-[10px] font-black tracking-widest uppercase rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (isSessionComplete) {
    const correctCount = questionsForDay.reduce((acc, q, idx) => {
      return acc + (userAnswers[idx] === q.correctAnswer ? 1 : 0);
    }, 0);

    return (
      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-accent-purple/10 rounded-3xl mb-4">
            <Trophy className="w-12 h-12 text-accent-purple" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight uppercase">Session Complete!</h2>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <p className="text-[10px] font-black tracking-widest text-secondary uppercase">Accuracy</p>
              <p className="text-3xl font-black text-white">{Math.round((correctCount / questionsForDay.length) * 100)}%</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black tracking-widest text-secondary uppercase">Score</p>
              <p className="text-3xl font-black text-white">{correctCount}/{questionsForDay.length}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={async () => {
                setIsNavigatingToAnalysis(true);
                await onNavigate({ questions: questionsForDay, userAnswers, timeSpent });
                // We don't reset setIsNavigatingToAnalysis here as we're navigating away
              }}
              disabled={isNavigatingToAnalysis}
              className="mt-8 px-8 py-4 bg-accent-purple text-white text-xs font-black tracking-widest uppercase rounded-xl hover:scale-105 transition-all shadow-xl shadow-accent-purple/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100"
            >
              {isNavigatingToAnalysis ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <BarChart3 className="w-4 h-4" />
              )}
              {isNavigatingToAnalysis ? 'Analyzing...' : 'View Detailed Analysis'}
            </button>
            <button 
              onClick={handleExit}
              className="mt-8 px-8 py-4 bg-white/5 text-secondary text-xs font-black tracking-widest uppercase rounded-xl hover:bg-white/10 transition-all border border-white/5"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </main>
    );
  }

  const progress = ((currentQuestionIndex + 1) / questionsForDay.length) * 100;

  return (
    <main className="pt-24 pb-32 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
      {/* Left Column: Question Canvas */}
      <div className="lg:col-span-8 space-y-8">
        {/* Header: Progress & Timer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex-grow max-w-xs">
              <div className="flex justify-between text-[10px] font-black tracking-widest text-secondary uppercase mb-2">
                <span>Question {currentQuestionIndex + 1} of {questionsForDay.length}</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-accent-purple"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 ${timerColor} transition-colors`}>
              <Timer className="w-4 h-4" />
              <span className="text-sm font-black tabular-nums">{formatTime(timeLeft)}</span>
            </div>
            {!isSessionComplete && (
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 bg-white/5 rounded-xl border border-white/5 text-secondary hover:text-white transition-colors"
                title={isPaused ? "Resume Timer" : "Pause Timer"}
              >
                {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
              </button>
            )}
          </div>
        </div>

        {/* Question Card */}
        <section className={`bg-surface-container p-8 md:p-12 rounded-3xl border border-outline-variant/10 shadow-2xl relative transition-all duration-500 ${isPaused ? 'blur-md pointer-events-none' : ''}`}>
          <div className="flex gap-2 mb-6">
            <span className="px-2 py-1 bg-accent-purple/10 text-accent-purple text-[8px] font-black tracking-widest uppercase rounded">{question.type}</span>
            <span className="px-2 py-1 bg-white/5 text-secondary text-[8px] font-black tracking-widest uppercase rounded">{question.category}</span>
          </div>
          
          <div className="text-xl md:text-2xl font-bold text-white leading-relaxed mb-8">
            {question.passage && (
              <div className="mb-6 p-6 bg-white/5 rounded-2xl border border-white/5 text-base font-normal text-secondary leading-relaxed italic">
                {question.passage}
              </div>
            )}
            <div className="question-text mb-6">
              {question.text}
            </div>
            {question.statements && (
              <div className="space-y-3 mb-8">
                {question.statements.map((s) => (
                  <div key={s.id} className="p-4 bg-white/5 rounded-xl border border-white/5 text-base font-medium text-accent-purple flex gap-3">
                    <span className="font-black">{s.id}</span>
                    <span>{s.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {(question.options || (question.type === 'Data Sufficiency' ? DS_OPTIONS : [])).map((option) => {
              const isSelected = option.id === selectedAnswer;
              
              let buttonStyle = isSelected 
                ? "bg-accent-purple border-accent-purple text-white"
                : "bg-surface-container-low border-outline-variant/5 text-secondary hover:border-outline-variant/30";

              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(option.id)}
                  disabled={isPaused}
                  className={`group flex items-center gap-4 p-5 rounded-2xl border text-left transition-all duration-300 ${buttonStyle}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm transition-colors ${
                    isSelected ? 'bg-current text-background' : 'bg-white/5 text-secondary'
                  }`}>
                    {option.id}
                  </div>
                  <span className="text-sm font-bold flex-grow">{option.text}</span>
                </button>
              );
            })}
          </div>

          {/* Next Question Button */}
          {selectedAnswer && (
            <div className="mt-8 pt-8 border-t border-white/10">
              <button 
                onClick={handleNextQuestion}
                className="w-full py-5 bg-accent-purple text-white text-xs font-black tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-accent-purple/20"
              >
                {currentQuestionIndex < questionsForDay.length - 1 ? 'Next Question' : 'Finish Session'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>

        {/* Pause Overlay */}
        <AnimatePresence>
          {isPaused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/40 backdrop-blur-sm rounded-3xl"
            >
              <div className="p-8 bg-surface-container rounded-3xl border border-outline-variant/10 shadow-2xl flex flex-col items-center gap-6">
                <div className="w-16 h-16 bg-accent-amber/10 rounded-full flex items-center justify-center text-accent-amber">
                  <Pause className="w-8 h-8 fill-current" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Session Paused</h3>
                  <p className="text-secondary text-sm">Take a breath. Your progress is safe.</p>
                </div>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-4 bg-accent-purple text-white text-xs font-black tracking-widest uppercase rounded-xl flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" /> Resume Session
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column: Scratchpad */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="bg-surface-container rounded-3xl border border-outline-variant/10 overflow-hidden flex flex-col h-[500px]">
          <div className="p-6 border-b border-outline-variant/10 flex items-center gap-3">
            <Edit3 className="w-5 h-5 text-accent-purple" />
            <h3 className="text-xs font-black tracking-widest text-white uppercase">Digital Scratchpad</h3>
          </div>
          <textarea
            value={scratchpad}
            onChange={(e) => setScratchpad(e.target.value)}
            placeholder="Use this space for calculations and notes..."
            className="flex-grow p-6 bg-transparent text-secondary font-mono text-sm resize-none focus:outline-none placeholder:text-white/10"
          />
          <div className="p-4 bg-white/5 border-t border-outline-variant/10 flex justify-between items-center">
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Auto-saving...</span>
            <button 
              onClick={() => setScratchpad('')}
              className="text-[10px] font-black text-white uppercase tracking-widest hover:text-accent-purple transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </aside>
    </main>
  );
};
