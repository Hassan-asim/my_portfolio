import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { handleThemeToggleClick } = useGamification();

  const handleClick = () => {
    toggleTheme();
    handleThemeToggleClick();
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-14 h-14 rounded-full shadow-2xl z-50 flex items-center justify-center"
      style={{
        background: theme === 'dark' 
          ? 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)'
          : 'linear-gradient(135deg, #3b82f6, #6366f1, #8b5cf6)'
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1 }}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -180, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-white text-xl"
      >
        {theme === 'dark' ? <FaSun /> : <FaMoon />}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
