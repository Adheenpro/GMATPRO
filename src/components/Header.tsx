import React, { useState, useRef, useEffect } from 'react';
import { Menu, Flame, Heart, ArrowLeft, LogOut, User as UserIcon, BarChart3, Settings, UserCircle, X } from 'lucide-react';
import { useAuth } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  streak?: number;
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
  onNavigate?: (page: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  streak, 
  title,
  onBack,
  showBack = false,
  onNavigate
}) => {
  const { user, userData, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  const displayTitle = title || (user?.displayName ? user.displayName : "Guest User");
  const displayStreak = streak !== undefined ? streak : (userData?.streak ?? 0);

  const getFlameColor = (s: number) => {
    if (s === 0) return 'text-secondary/30 fill-transparent';
    if (s < 5) return 'text-orange-400 fill-orange-400';
    if (s < 10) return 'text-orange-500 fill-orange-500 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]';
    return 'text-red-500 fill-red-500 animate-pulse drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]';
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          {showBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-surface-container rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
          )}
          <h1 className="text-[11px] sm:text-lg font-black tracking-tighter text-white uppercase truncate max-w-[140px] sm:max-w-none leading-tight">
            {displayTitle}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-3 py-1 bg-surface-container rounded-full text-sm font-bold">
            {displayStreak} <Flame className={`w-4 h-4 transition-all duration-500 ${getFlameColor(displayStreak)}`} />
          </div>
          
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant/20 overflow-hidden hover:ring-2 hover:ring-white/20 transition-all"
            >
              {user?.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || 'User'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-surface-container text-white">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-surface-container-low border border-outline-variant/10 rounded-xl shadow-2xl overflow-hidden py-1 z-[60]">
                <div className="px-4 py-3 border-b border-outline-variant/10">
                  <p className="text-xs font-bold text-white truncate">{user?.displayName || 'Guest User'}</p>
                  <p className="text-[10px] text-secondary truncate">{user?.email || 'guest@example.com'}</p>
                </div>
                
                <div className="py-1 border-b border-outline-variant/10">
                  <button 
                    onClick={() => {
                      // Navigate to profile if it exists
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-xs text-secondary hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <UserCircle className="w-4 h-4" />
                    <span>My Profile</span>
                  </button>
                  <button 
                    onClick={() => {
                      onNavigate?.('dashboard');
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-xs text-secondary hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Past Exam Analysis</span>
                  </button>
                  <button 
                    onClick={() => {
                      // Navigate to settings if it exists
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2 text-xs text-secondary hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </button>
                </div>

                <button 
                  onClick={() => {
                    setShowLogoutConfirm(true);
                    setShowProfileMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-xs text-red-400 hover:bg-white/5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

    </header>
    
    {/* Logout Confirmation Modal */}
    <AnimatePresence>
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLogoutConfirm(false)}
            className="absolute inset-0 bg-background/90 backdrop-blur-md"
          ></motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10 shadow-2xl text-center"
          >
            <button 
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute top-4 right-4 p-2 text-secondary hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <LogOut className="w-8 h-8 text-red-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Sign Out?</h3>
            <p className="text-secondary text-sm mb-8 leading-relaxed">
              Are you sure you want to sign out of your account? Your progress is saved, but you'll need to sign back in to continue.
            </p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => {
                  logout();
                  setShowLogoutConfirm(false);
                }}
                className="w-full bg-red-500 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-red-600 transition-all active:scale-95"
              >
                Yes, Sign Out
              </button>
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="w-full bg-surface-container-highest/30 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-surface-bright transition-all"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  </>
);
};
