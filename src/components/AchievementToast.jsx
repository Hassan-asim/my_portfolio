import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaStar, FaRocket, FaCode, FaHeart, FaLightbulb, FaGem, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AchievementToast = ({ achievement, onClose }) => {
  const getIcon = (type) => {
    const iconMap = {
      'first-visit': FaHeart,
      'project-view': FaCode,
      'contact-sent': FaRocket,
      'admin-access': FaGem,
      'lab-unlock': FaLightbulb,
      'theme-change': FaStar,
      'mobile-view': FaMedal,
      'achievement-master': FaTrophy
    };
    return iconMap[type] || FaStar;
  };

  const getColor = (type) => {
    const colorMap = {
      'first-visit': 'from-pink-500 to-rose-500',
      'project-view': 'from-blue-500 to-cyan-500',
      'contact-sent': 'from-green-500 to-emerald-500',
      'admin-access': 'from-purple-500 to-violet-500',
      'lab-unlock': 'from-yellow-500 to-orange-500',
      'theme-change': 'from-indigo-500 to-purple-500',
      'mobile-view': 'from-teal-500 to-cyan-500',
      'achievement-master': 'from-amber-500 to-yellow-500'
    };
    return colorMap[type] || 'from-gray-500 to-gray-600';
  };

  const IconComponent = getIcon(achievement.type);
  const gradientClass = getColor(achievement.type);

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      className="fixed top-4 right-4 z-50 max-w-sm"
      initial={{ opacity: 0, x: 300, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.8 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30 
      }}
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header with gradient background */}
        <div className={`bg-gradient-to-r ${gradientClass} p-4 text-white relative`}>
          <div className="flex items-center space-x-3">
            <motion.div
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 0.6,
                repeat: 2,
                ease: "easeInOut"
              }}
            >
              <IconComponent className="text-white text-lg" />
            </motion.div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Achievement Unlocked!</h3>
              <p className="text-sm opacity-90">{achievement.title}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
          
          {/* Sparkle effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: [0, (Math.random() - 0.5) * 50],
                  y: [0, (Math.random() - 0.5) * 50]
                }}
                transition={{ 
                  duration: 2,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
            {achievement.description}
          </p>
          
          {achievement.points && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Points earned:
              </span>
              <span className="font-bold text-yellow-600 dark:text-yellow-400">
                +{achievement.points}
              </span>
            </div>
          )}

          {achievement.rarity && (
            <div className="mt-2">
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                achievement.rarity === 'common' ? 'bg-gray-100 text-gray-800' :
                achievement.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                achievement.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {achievement.rarity.toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Progress bar for multi-step achievements */}
        {achievement.progress && (
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
              <span>Progress</span>
              <span>{achievement.progress.current}/{achievement.progress.total}</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                className={`h-2 rounded-full bg-gradient-to-r ${gradientClass}`}
                initial={{ width: 0 }}
                animate={{ 
                  width: `${(achievement.progress.current / achievement.progress.total) * 100}%` 
                }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// Toast notification function
export const showAchievementToast = (achievement) => {
  const toastId = toast.custom(
    (t) => (
      <AchievementToast 
        achievement={achievement} 
        onClose={() => toast.dismiss(t.id)} 
      />
    ),
    {
      duration: 5000,
      position: 'top-right'
    }
  );
  
  return toastId;
};

export default AchievementToast;
