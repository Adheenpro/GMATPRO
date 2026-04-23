import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, ArrowLeft, Mail, Lock, Eye, EyeOff, User, Chrome, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import { useAuth } from '../firebase';

interface SignUpPageProps {
  onNavigate: (page: Page) => void;
  onSignUpSuccess: () => void;
  onBack: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onNavigate, onSignUpSuccess, onBack }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { signInWithGoogle } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for actual signup logic
    console.log('Signing up with:', name, email, password);
    onSignUpSuccess();
  };

  const handleGoogleSignUp = async () => {
    await signInWithGoogle();
    onSignUpSuccess();
  };

  return (
    <main className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 pb-32 overflow-hidden">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 p-3 bg-surface-container rounded-2xl border border-outline-variant/10 text-secondary hover:text-white transition-all hover:scale-105 active:scale-95 z-20 group"
      >
        <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-surface-container-highest/10 blur-[100px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <UserPlus className="w-8 h-8 text-background" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter mb-2">Join the Elite</h1>
          <p className="text-secondary text-sm">Start your journey to the peak.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-4 pl-12 pr-12 text-white text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-white text-background py-5 rounded-xl font-black uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all shadow-[0_10px_20px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2"
          >
            Create Account <ArrowRight className="w-4 h-4" />
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/10"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
              <span className="bg-surface-container-low px-4 text-secondary">Or join with</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full bg-surface-container border border-outline-variant/20 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-surface-bright transition-colors"
          >
            <Chrome className="w-5 h-5" />
            <span>Google Account</span>
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-secondary text-xs">
            Already have an account?{' '}
            <button 
              onClick={() => onNavigate('login')}
              className="text-white font-bold hover:underline"
            >
              Log In
            </button>
          </p>
        </div>
      </motion.div>
    </main>
  );
};
