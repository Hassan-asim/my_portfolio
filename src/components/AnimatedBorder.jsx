import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedBorder = ({ children, className = '', variant = 'default' }) => {
  const { theme } = useTheme();
  
  const variants = {
    default: {
      background: 'linear-gradient(45deg, #60a5fa, #818cf8, #a78bfa, #60a5fa)',
      backgroundSize: '400% 400%',
    },
    subtle: {
      background: 'linear-gradient(45deg, #3b82f6, #6366f1, #8b5cf6, #3b82f6)',
      backgroundSize: '400% 400%',
    },
    accent: {
      background: 'linear-gradient(45deg, #a78bfa, #60a5fa, #818cf8, #a78bfa)',
      backgroundSize: '400% 400%',
    }
  };

  const animationDuration = typeof window !== 'undefined' && window.innerWidth < 768 ? 12 : 8;
  const strokeWidth = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2;

  const getBackgroundColor = () => {
    return theme === 'dark' ? 'bg-space-navy' : 'bg-off-white';
  };

  return (
    <motion.div
      className={`relative rounded-2xl ${className}`}
      style={{
        ...variants[variant],
        padding: `${strokeWidth}px`
      }}
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
      }}
      transition={{
        duration: animationDuration,
        repeat: Infinity,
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
