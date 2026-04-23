/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Page } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { PathPage } from './pages/PathPage';
import { QuestionPage } from './pages/QuestionPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { PathSelectionPage } from './pages/PathSelectionPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { TodayPage } from './pages/TodayPage';
import { ErrorLogPage } from './pages/ErrorLogPage';
import { ProgressPage } from './pages/ProgressPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { AnimatePresence, motion } from 'motion/react';
import { AuthProvider, useAuth, saveSession } from './firebase';
import { SessionResult } from './pages/QuestionPage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [lastSessionResult, setLastSessionResult] = useState<SessionResult | null>(null);
  const { user, loading, signInWithGoogle } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Redirect to path-selection if user is logged in and on landing/login/signup
  useEffect(() => {
    if (user && ['landing', 'login', 'signup'].includes(currentPage)) {
      setCurrentPage('path-selection');
    }
  }, [user, currentPage]);

  // Redirect to landing ONLY if user was previously logged in and now is not (Logout)
  const prevUser = useRef(user);
  useEffect(() => {
    if (prevUser.current && !user && !loading) {
      setCurrentPage('landing');
    }
    prevUser.current = user;
  }, [user, loading]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleBack = () => {
    switch (currentPage) {
      case 'login':
      case 'signup':
      case 'path-selection':
        setCurrentPage('landing');
        break;
      case 'onboarding':
        setCurrentPage('path-selection');
        break;
      case 'dashboard':
      case 'path':
        setCurrentPage('path-selection');
        break;
      case 'today':
        setCurrentPage('dashboard');
        break;
      case 'question':
        if (selectedPath === 'ultimate') {
          setCurrentPage('today');
        } else {
          setCurrentPage('path');
        }
        break;
      case 'analysis':
        if (selectedPath === 'standard') {
          setCurrentPage('path');
        } else {
          setCurrentPage('dashboard');
        }
        break;
      case 'error-log':
      case 'progress':
        if (selectedPath === 'standard') {
          setCurrentPage('path');
        } else {
          setCurrentPage('dashboard');
        }
        break;
      default:
        setCurrentPage('landing');
    }
  };

  const handleStart = () => {
    navigateTo('path-selection');
  };

  const handleSelectPath = (pathId: string) => {
    setSelectedPath(pathId);
    if (pathId === 'ultimate') {
      navigateTo('onboarding');
    } else {
      navigateTo('path');
    }
  };

  const handleOnboardingComplete = (data: { targetScore: string; dailyHours: string }) => {
    console.log('Onboarding data:', data);
    navigateTo('dashboard');
  };

  const handleFinishSession = async (result: SessionResult) => {
    setLastSessionResult(result);
    
    if (user) {
      try {
        const correctCount = result.questions.reduce((acc, q, idx) => {
          return acc + (result.userAnswers[idx] === q.correctAnswer ? 1 : 0);
        }, 0);
        
        const accuracy = Math.round((correctCount / result.questions.length) * 100);
        const totalTimeSpent = Object.values(result.timeSpent).reduce((acc, t) => acc + t, 0);
        const xpEarned = correctCount * 10; // 10 XP per correct answer

        await saveSession(user.uid, {
          day: currentDay,
          accuracy,
          timeSpent: totalTimeSpent,
          xpEarned,
          questionCount: result.questions.length,
          correctCount
        });
      } catch (error) {
        console.error('Session results were not saved to database:', error);
        // We still proceed to analysis so the user sees their feedback
      }
    }

    setCurrentDay(prev => prev + 1);
    navigateTo('analysis');
  };

  const handleSelectDay = (day: number) => {
    setCurrentDay(day);
    navigateTo('question');
  };

  const handlePageChange = (page: Page) => {
    if (page === 'dashboard' && selectedPath === 'standard') {
      navigateTo('path');
    } else {
      navigateTo(page);
    }
  };

  const getPageTitle = (page: Page): string => {
    switch (page) {
      case 'dashboard': return 'Daily Momentum';
      case 'path': return 'Daily Adaptive Practice';
      case 'today': return "Today's Sprint";
      case 'question': return 'Practice Session';
      case 'error-log': return 'Error Log';
      case 'progress': return 'Performance';
      case 'analysis': return 'Test Analysis';
      case 'path-selection': return 'Choose Your Path';
      default: return user?.displayName || 'Guest User';
    }
  };

  const renderPage = () => {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
        </div>
      );
    }

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onStart={handleStart} 
            onLogin={signInWithGoogle}
            onSignUp={signInWithGoogle}
          />
        );
      case 'login':
        return <LoginPage onNavigate={navigateTo} onLoginSuccess={handleStart} onBack={handleBack} />;
      case 'signup':
        return <SignUpPage onNavigate={navigateTo} onSignUpSuccess={handleStart} onBack={handleBack} />;
      case 'path-selection':
        return <PathSelectionPage onSelectPath={handleSelectPath} onBack={handleBack} />;
      case 'onboarding':
        return <OnboardingPage onComplete={handleOnboardingComplete} onBack={handleBack} />;
      case 'dashboard':
        return <DashboardPage onNavigate={navigateTo} day={currentDay} />;
      case 'today':
        return <TodayPage onNavigate={navigateTo} onBack={handleBack} day={currentDay} />;
      case 'path':
        return <PathPage onNavigate={navigateTo} onSelectDay={handleSelectDay} currentDay={currentDay} />;
      case 'question':
        return <QuestionPage onNavigate={handleFinishSession} onBack={handleBack} day={currentDay} />;
      case 'analysis':
        return lastSessionResult ? <AnalysisPage result={lastSessionResult} onBack={handleBack} /> : <DashboardPage onNavigate={navigateTo} day={currentDay} />;
      case 'error-log':
        return <ErrorLogPage />;
      case 'progress':
        return <ProgressPage />;
      default:
        return (
          <LandingPage 
            onStart={handleStart} 
            onLogin={signInWithGoogle}
            onSignUp={signInWithGoogle}
          />
        );
    }
  };

  const hideNavPages: Page[] = ['landing', 'login', 'signup', 'onboarding'];

  return (
    <div className="min-h-screen bg-background text-on-background">
      {!hideNavPages.includes(currentPage) && (
        <Header 
          onBack={handleBack} 
          showBack={true} 
          onNavigate={navigateTo}
          title={getPageTitle(currentPage)}
        />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {!hideNavPages.includes(currentPage) && (
        <BottomNav 
          currentPage={currentPage === 'path' ? 'dashboard' : currentPage} 
          onPageChange={handlePageChange} 
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
