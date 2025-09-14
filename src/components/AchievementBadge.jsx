import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaStar, FaRocket, FaCode, FaHeart, FaLightbulb, FaGem } from 'react-icons/fa';

const AchievementBadge = ({ 
  achievement, 
  isUnlocked, 
  isNew = false, 
  onUnlock,
  size = 'medium',
  showTooltip = true 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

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

  const getSizeClasses = (size) => {
    const sizeMap = {
      'small': 'w-8 h-8 text-sm',
      'medium': 'w-12 h-12 text-lg',
      'large': 'w-16 h-16 text-2xl',
      'xl': 'w-20 h-20 text-3xl'
    };
    return sizeMap[size] || sizeMap.medium;
  };

  const IconComponent = getIcon(achievement.type);
  const gradientClass = getColor(achievement.type);
  const sizeClasses = getSizeClasses(size);

  useEffect(() => {
    if (isNew && isUnlocked) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isNew, isUnlocked]);

  const handleClick = () => {
    if (isUnlocked && onUnlock) {
      onUnlock(achievement);
    }
  };

  return (
    <div className="relative">
      <motion.div
        className={`relative ${sizeClasses} rounded-full cursor-pointer transition-all duration-300 ${
          isUnlocked 
            ? 'opacity-100 hover:scale-110' 
            : 'opacity-30 grayscale'
        }`}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: isUnlocked ? 1.1 : 1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradientClass} ${
          isUnlocked ? 'shadow-lg' : 'shadow-md'
        }`} />
        
        {/* Icon */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <IconComponent className="text-white drop-shadow-lg" />
        </div>

        {/* Unlock animation */}
        <AnimatePresence>
          {isAnimating && (
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-yellow-400"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [1, 0, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: 3,
                ease: "easeInOut"
              }}
            />
          )}
        </AnimatePresence>

        {/* New badge */}
        {isNew && isUnlocked && (
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-xs text-white font-bold">!</span>
          </motion.div>
        )}

        {/* Sparkle effect for new achievements */}
        <AnimatePresence>
          {isAnimating && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                  style={{
                    left: `${20 + (i * 10)}%`,
                    top: `${20 + (i * 10)}%`
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    x: [0, (Math.random() - 0.5) * 20],
                    y: [0, (Math.random() - 0.5) * 20]
                  }}
                  transition={{ 
                    duration: 1.5,
                    delay: i * 0.1,
                    repeat: 2
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && isHovered && (
          <motion.div
            className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-50 whitespace-nowrap"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="font-semibold">{achievement.title}</div>
            <div className="text-xs text-gray-300">{achievement.description}</div>
            {achievement.points && (
              <div className="text-xs text-yellow-400 mt-1">
                +{achievement.points} points
              </div>
            )}
            {/* Tooltip arrow */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AchievementBadge;
