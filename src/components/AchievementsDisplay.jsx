import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGamification } from '../contexts/GamificationContext';
import AchievementBadge from './AchievementBadge';
import { FaTrophy, FaMedal, FaStar, FaRocket, FaCode, FaHeart, FaLightbulb, FaGem, FaTimes } from 'react-icons/fa';

const AchievementsDisplay = ({ showAll = false, maxDisplay = 6 }) => {
  const { 
    getUnlockedAchievements, 
    getAchievementProgress, 
    totalPoints,
    newAchievements 
  } = useGamification();
  
  const [showModal, setShowModal] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  
  const unlockedAchievements = getUnlockedAchievements();
  const progress = getAchievementProgress();
  const displayAchievements = showAll ? unlockedAchievements : unlockedAchievements.slice(0, maxDisplay);

  const getRarityColor = (rarity) => {
    const colors = {
      'common': 'text-gray-500',
      'rare': 'text-blue-500',
      'epic': 'text-purple-500',
      'legendary': 'text-yellow-500'
    };
    return colors[rarity] || colors.common;
  };

  const getRarityIcon = (rarity) => {
    const icons = {
      'common': FaStar,
      'rare': FaMedal,
      'epic': FaGem,
      'legendary': FaTrophy
    };
    const IconComponent = icons[rarity] || FaStar;
    return <IconComponent className={`w-4 h-4 ${getRarityColor(rarity)}`} />;
  };

  return (
    <div className="space-y-4">
      {/* Header with stats */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Achievements
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {progress.unlocked}/{progress.total} unlocked ({progress.percentage}%)
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {totalPoints}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Total Points
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          className="h-2 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress.percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      {/* Achievements grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {displayAchievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => {
              setSelectedAchievement(achievement);
              setShowModal(true);
            }}
          >
            <AchievementBadge
              achievement={achievement}
              isUnlocked={true}
              isNew={newAchievements.some(a => a.id === achievement.id)}
              size="medium"
              showTooltip={false}
            />
          </motion.div>
        ))}
        
        {/* Show more button if there are more achievements */}
        {!showAll && unlockedAchievements.length > maxDisplay && (
          <motion.button
            onClick={() => setShowModal(true)}
            className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-lg font-bold">
              +{unlockedAchievements.length - maxDisplay}
            </span>
          </motion.button>
        )}
      </div>

      {/* View all button */}
      {!showAll && (
        <button
          onClick={() => setShowModal(true)}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          View All Achievements
        </button>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  All Achievements
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <FaTimes className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {unlockedAchievements.map((achievement) => (
                    <motion.div
                      key={achievement.id}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => {
                        setSelectedAchievement(achievement);
                      }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start space-x-3">
                        <AchievementBadge
                          achievement={achievement}
                          isUnlocked={true}
                          size="small"
                          showTooltip={false}
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                            {achievement.title}
                          </h3>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            {achievement.description}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-1">
                              {getRarityIcon(achievement.rarity)}
                              <span className={`text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                                {achievement.rarity.toUpperCase()}
                              </span>
                            </div>
                            <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400">
                              +{achievement.points}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {unlockedAchievements.length === 0 && (
                  <div className="text-center py-12">
                    <FaTrophy className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      No Achievements Yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Start exploring to unlock your first achievement!
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement detail modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <AchievementBadge
                  achievement={selectedAchievement}
                  isUnlocked={true}
                  size="xl"
                  showTooltip={false}
                />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
                  {selectedAchievement.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {selectedAchievement.description}
                </p>
                <div className="flex items-center justify-center space-x-4 mt-4">
                  <div className="flex items-center space-x-1">
                    {getRarityIcon(selectedAchievement.rarity)}
                    <span className={`font-medium ${getRarityColor(selectedAchievement.rarity)}`}>
                      {selectedAchievement.rarity.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-yellow-600 dark:text-yellow-400 font-bold">
                    +{selectedAchievement.points} points
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAchievement(null)}
                  className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AchievementsDisplay;
