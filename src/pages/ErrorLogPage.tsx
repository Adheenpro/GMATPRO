import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ArrowRight, AlertCircle, ChevronRight, Loader2 } from 'lucide-react';
import { useAuth, db, handleFirestoreError, OperationType } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export const ErrorLogPage: React.FC = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');
  const [errors, setErrors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const path = `users/${user.uid}/errorLog`;
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const errorData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setErrors(errorData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const sections = ['All', 'Quantitative', 'Verbal', 'Data Insights'];

  const filteredErrors = filter === 'All' 
    ? errors 
    : errors.filter(e => {
        if (filter === 'Quantitative') return e.section === 'Quantitative Reasoning';
        if (filter === 'Verbal') return e.section === 'Verbal Reasoning';
        if (filter === 'Data Insights') return e.section === 'Data Insights';
        return e.section === filter;
      });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-accent-purple animate-spin" />
      </div>
    );
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="text-4xl font-black text-white tracking-tight uppercase">Error Log</h2>
        <p className="text-secondary text-sm">Review your mistakes to build mastery.</p>
      </motion.div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {sections.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${
              filter === s 
                ? 'bg-accent-purple text-white shadow-lg shadow-accent-purple/20' 
                : 'bg-surface-container border border-outline-variant/10 text-secondary hover:border-outline-variant/30'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Error List */}
      <section className="space-y-4">
        {filteredErrors.length === 0 ? (
          <div className="p-12 text-center bg-surface-container rounded-3xl border border-dashed border-outline-variant/20">
            <p className="text-secondary text-xs font-black tracking-widest uppercase">No errors logged yet. Keep practicing!</p>
          </div>
        ) : (
          filteredErrors.map((error, index) => (
            <motion.div
              key={error.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-surface-container rounded-2xl border border-outline-variant/10 flex items-center justify-between group hover:border-accent-purple/30 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black tracking-widest uppercase ${
                    error.section?.includes('Quant') ? 'bg-accent-teal/10 text-accent-teal' :
                    error.section?.includes('Verbal') ? 'bg-accent-purple/10 text-accent-purple' :
                    'bg-accent-amber/10 text-accent-amber'
                  }`}>
                    {error.section}
                  </span>
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{error.topic}</span>
                </div>
                <p className="text-white font-bold leading-relaxed">{error.text}</p>
                <p className="text-[8px] font-black text-secondary uppercase tracking-widest">{error.date}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
            </motion.div>
          ))
        )}
      </section>

      {/* Most Repeated Mistake Card */}
      {errors.length > 0 && (
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="p-8 bg-surface-container-high rounded-3xl border border-accent-amber/30 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-amber/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3 text-accent-amber">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-sm font-black tracking-widest uppercase">Most Repeated Mistake</h3>
            </div>

            <div className="space-y-2">
              <p className="text-white text-xl font-black leading-tight">
                Neglecting non-integer cases in Number Properties.
              </p>
              <p className="text-secondary text-sm leading-relaxed">
                You've made this mistake 4 times this week. It's costing you an average of 12 points per practice set.
              </p>
            </div>

            <button className="flex items-center gap-2 text-accent-amber text-[10px] font-black tracking-widest uppercase group-hover:gap-4 transition-all">
              Start Targeted Drill <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.section>
      )}
    </main>
  );
};
