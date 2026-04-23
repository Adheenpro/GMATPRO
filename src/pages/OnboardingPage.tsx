import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Clock, ArrowRight, ArrowLeft } from 'lucide-react';

interface OnboardingPageProps {
  onComplete: (data: { targetScore: string; dailyHours: string }) => void;
  onBack: () => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [targetScore, setTargetScore] = useState('');
  const [dailyHours, setDailyHours] = useState('');

  const scores = [
    { label: '600-650', value: '600' },
    { label: '650-700', value: '650' },
    { label: '700-750', value: '700', highlighted: true },
    { label: '750-805', value: '750' },
  ];

  const hours = [
    { label: '1-2 Hours', value: '1-2' },
    { label: '2-4 Hours', value: '2-4' },
    { label: '4+ Hours', value: '4+' },
  ];

  const handleNext = () => {
    if (step === 1 && targetScore) {
      setStep(2);
    } else if (step === 2 && dailyHours) {
      onComplete({ targetScore, dailyHours });
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      onBack();
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-background relative">
      <button 
        onClick={handleBack}
        className="absolute top-8 left-8 p-3 bg-surface-container rounded-2xl border border-outline-variant/10 text-secondary hover:text-white transition-all hover:scale-105 active:scale-95 z-20 group"
      >
        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      <div className="max-w-md w-full">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          <div className="text-center">
            <div className="inline-flex p-3 bg-accent-purple/10 rounded-2xl mb-6">
              {step === 1 ? (
                <Target className="w-8 h-8 text-accent-purple" />
              ) : (
                <Clock className="w-8 h-8 text-accent-purple" />
              )}
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase mb-2">
              {step === 1 ? 'Target Score' : 'Daily Commitment'}
            </h2>
            <p className="text-secondary text-sm">
              {step === 1 
                ? 'What is your peak GMAT Focus target?' 
                : 'How many hours can you dedicate daily?'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {(step === 1 ? scores : hours).map((option) => (
              <button
                key={option.value}
                onClick={() => step === 1 ? setTargetScore(option.value) : setDailyHours(option.value)}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                  (step === 1 ? targetScore === option.value : dailyHours === option.value)
                    ? 'bg-accent-purple border-accent-purple text-white shadow-[0_0_20px_rgba(83,74,183,0.3)]'
                    : (option as any).highlighted 
                      ? 'bg-surface-container border-accent-purple/50 text-white'
                      : 'bg-surface-container border-outline-variant/10 text-secondary hover:border-outline-variant/30'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">{option.label}</span>
                  {(step === 1 ? targetScore === option.value : dailyHours === option.value) && (
                    <ArrowRight className="w-5 h-5" />
                  )}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={step === 1 ? !targetScore : !dailyHours}
            className="w-full py-5 bg-white text-background font-black tracking-widest uppercase rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2"
          >
            {step === 1 ? 'Next Step' : 'Generate Plan'}
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="flex justify-center gap-2">
            <div className={`w-2 h-2 rounded-full ${step === 1 ? 'bg-accent-purple' : 'bg-surface-container-highest'}`} />
            <div className={`w-2 h-2 rounded-full ${step === 2 ? 'bg-accent-purple' : 'bg-surface-container-highest'}`} />
          </div>
        </motion.div>
      </div>
    </main>
  );
};
