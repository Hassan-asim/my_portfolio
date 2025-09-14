import React from 'react';
import { motion } from 'framer-motion';
import { useGamification } from '../contexts/GamificationContext';

const ProgressBar = () => {
  const { progress, totalProjects, userActivity } = useGamification();
  const visitedCount = userActivity.visitedProjects.length;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-50"
    >
      <div className="bg-midnight-gray dark:bg-midnight-gray bg-light-gray dark:bg-light-gray rounded-2xl p-4 shadow-2xl border border-gray-600 dark:border-gray-400">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-soft-white dark:text-dark-charcoal">
            Exploration Progress
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-600">
            {visitedCount}/{totalProjects} Projects
          </span>
        </div>
        
        <div className="w-full bg-gray-700 dark:bg-gray-300 rounded-full h-3 mb-2">
          <motion.div
            className="h-3 rounded-full bg-gradient-to-r from-cyan via-indigo to-violet"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-600">
          <span>Keep exploring!</span>
          <span>{progress}% Complete</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressBar;
