import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedBorder = ({ children, className = '', variant = 'default' }) => {
  const { theme } = useTheme();
  
  const variants = {
    default: {
      background: '#3b82f6',
    },
    subtle: {
      background: '#6366f1',
    },
    accent: {
      background: '#8b5cf6',
    }
  };

  const animationDuration = typeof window !== 'undefined' && window.innerWidth < 768 ? 12 : 8;
  const strokeWidth = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2;

  const getBackgroundColor = () => {
    return theme === 'dark' ? 'bg-space-navy' : 'bg-off-white';
  };

  return (
    <motion.div
      className={`relative rounded-2xl ${className} border-2`}
      style={{
        ...variants[variant],
        padding: `${strokeWidth}px`
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
      }}
      transition={{
        duration: 0.3,
        ease: 'easeInOut'
      }}
    >
      <div className={`${getBackgroundColor()} rounded-2xl p-6 h-full`}>
        {children}
      </div>
    </motion.div>
  );
};

export default AnimatedBorder;
