import React from 'react';
import { Page, NAV_ITEMS } from '../types';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onPageChange }) => {
  return (
    <nav className="fixed bottom-0 w-full z-50 bg-background/80 backdrop-blur-md border-t border-outline-variant/10 pb-safe">
      <div className="flex justify-around items-center h-20 px-4 w-full max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-col items-center justify-center transition-all relative ${
                isActive ? 'text-white scale-110' : 'text-secondary opacity-50 hover:opacity-100'
              }`}
            >
              <Icon className={`w-6 h-6 mb-1 ${isActive ? 'fill-current' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-2 w-1 h-1 bg-white rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
