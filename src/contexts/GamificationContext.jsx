import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, addDoc, doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { showAchievementToast } from '../components/AchievementToast';

const GamificationContext = createContext();

export function useGamification() {
  return useContext(GamificationContext);
}

export function GamificationProvider({ children }) {
  const [userActivity, setUserActivity] = useState({
    userId: null,
    visitedProjects: [],
    timeSpentSeconds: 0,
    achievementsUnlocked: [],
    deviceType: 'desktop',
    platform: 'Windows',
    browser: 'Chrome',
    lastSeen: new Date().toISOString(),
    location: 'Unknown'
  });
  const [progress, setProgress] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [isLabUnlocked, setIsLabUnlocked] = useState(false);
  const [themeToggleClicks, setThemeToggleClicks] = useState(0);
  const [nameClickCount, setNameClickCount] = useState(0);
  const [lastNameClick, setLastNameClick] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [newAchievements, setNewAchievements] = useState([]);

  // Achievement definitions
  const achievementDefinitions = {
    'first-visit': {
      id: 'first-visit',
      type: 'first-visit',
      title: 'Welcome Explorer',
      description: 'First time visiting the portfolio!',
      points: 10,
      rarity: 'common',
      condition: (activity) => activity.timeSpentSeconds > 10
    },
    'project-view': {
      id: 'project-view',
      type: 'project-view',
      title: 'Project Explorer',
      description: 'Viewed your first project!',
      points: 15,
      rarity: 'common',
      condition: (activity) => activity.visitedProjects.length >= 1
    },
    'contact-sent': {
      id: 'contact-sent',
      type: 'contact-sent',
      title: 'Connection Maker',
      description: 'Sent a message through the contact form!',
      points: 25,
      rarity: 'rare',
      condition: (activity) => activity.contactFormSubmitted
    },
    'admin-access': {
      id: 'admin-access',
      type: 'admin-access',
      title: 'Secret Access',
      description: 'Discovered the admin dashboard!',
      points: 50,
      rarity: 'epic',
      condition: (activity) => activity.adminAccessed
    },
    'lab-unlock': {
      id: 'lab-unlock',
      type: 'lab-unlock',
      title: 'Lab Discoverer',
      description: 'Unlocked the secret lab!',
      points: 100,
      rarity: 'legendary',
      condition: (activity) => activity.labUnlocked
    },
    'theme-change': {
      id: 'theme-change',
      type: 'theme-change',
      title: 'Style Master',
      description: 'Changed the theme 5 times!',
      points: 20,
      rarity: 'rare',
      condition: (activity) => activity.themeToggleClicks >= 5
    },
    'mobile-view': {
      id: 'mobile-view',
      type: 'mobile-view',
      title: 'Mobile Master',
      description: 'Spent 2+ minutes on mobile!',
      points: 30,
      rarity: 'rare',
      condition: (activity) => activity.deviceType === 'mobile' && activity.timeSpentSeconds > 120
    },
    'achievement-master': {
      id: 'achievement-master',
      type: 'achievement-master',
      title: 'Achievement Master',
      description: 'Unlocked all achievements!',
      points: 200,
      rarity: 'legendary',
      condition: (activity) => activity.achievementsUnlocked.length >= 7
    }
  };

  useEffect(() => {
    // Initialize user session
    const userId = localStorage.getItem('visitorId') || uuidv4();
    localStorage.setItem('visitorId', userId);
    
    // Detect device type and platform
    const deviceType = detectDeviceType();
    const platform = detectPlatform();
    const browser = detectBrowser();
    
    setUserActivity(prev => ({
      ...prev,
      userId,
      deviceType,
      platform,
      browser
    }));

    // Start time tracking
    const startTime = Date.now();
    const interval = setInterval(() => {
      setUserActivity(prev => ({
        ...prev,
        timeSpentSeconds: Math.floor((Date.now() - startTime) / 1000),
        lastSeen: new Date().toISOString()
      }));
    }, 1000);

    // Load existing achievements
    loadUserAchievements(userId);

    return () => clearInterval(interval);
  }, []);

  const detectDeviceType = () => {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  };

  const detectPlatform = () => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Mac')) return 'MacOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iOS')) return 'iOS';
    return 'Unknown';
  };

  const detectBrowser = () => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    return 'Unknown';
  };

  const loadUserAchievements = async (userId) => {
    if (!db) return;
    
    try {
      const userRef = doc(db, 'userActivity', userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        setUserActivity(prev => ({
          ...prev,
          visitedProjects: data.visitedProjects || [],
          achievementsUnlocked: data.achievementsUnlocked || []
        }));
        setIsLabUnlocked(data.achievementsUnlocked?.includes('Lab Discoverer') || false);
      }
    } catch (error) {
      // Silently handle Firestore errors
    }
  };

  const trackProjectVisit = async (projectId) => {
    if (!userActivity.visitedProjects.includes(projectId)) {
      const newVisitedProjects = [...userActivity.visitedProjects, projectId];
      setUserActivity(prev => ({
        ...prev,
        visitedProjects: newVisitedProjects
      }));

      // Update progress
      const newProgress = Math.floor((newVisitedProjects.length / totalProjects) * 100);
      setProgress(newProgress);

      // Check for achievements
      checkAchievements(newVisitedProjects);

      // Save to Firestore
      await saveUserActivity({
        ...userActivity,
        visitedProjects: newVisitedProjects
      });
    }
  };

  const checkAchievements = (activityData = userActivity) => {
    const newAchievements = [];
    const currentAchievements = activityData.achievementsUnlocked || [];
    
    // Check each achievement definition
    Object.values(achievementDefinitions).forEach(achievement => {
      if (!currentAchievements.includes(achievement.id) && achievement.condition(activityData)) {
        newAchievements.push(achievement);
      }
    });

    // Show achievement toasts and update state
    if (newAchievements.length > 0) {
      newAchievements.forEach(achievement => {
        showAchievementToast(achievement);
      });

      const updatedAchievements = [...currentAchievements, ...newAchievements.map(a => a.id)];
      const newPoints = newAchievements.reduce((total, achievement) => total + achievement.points, 0);
      
      setUserActivity(prev => ({
        ...prev,
        achievementsUnlocked: updatedAchievements
      }));
      
      setTotalPoints(prev => prev + newPoints);
      setNewAchievements(prev => [...prev, ...newAchievements]);
      
      // Save to Firestore
      saveUserActivity({
        ...activityData,
        achievementsUnlocked: updatedAchievements,
        totalPoints: totalPoints + newPoints
      });
    }
  };

  const handleNameClick = () => {
    const now = Date.now();
    if (now - lastNameClick < 2000) { // Within 2 seconds
      setNameClickCount(prev => {
        const newCount = prev + 1;
        if (newCount >= 3 && !isLabUnlocked) {
          unlockLab();
        }
        return newCount;
      });
    } else {
      setNameClickCount(1);
    }
    setLastNameClick(now);
  };

  const unlockLab = () => {
    setIsLabUnlocked(true);
    const newAchievements = [...userActivity.achievementsUnlocked, 'Lab Discoverer'];
    setUserActivity(prev => ({
      ...prev,
      achievementsUnlocked: newAchievements
    }));
    
    toast.success('🔬 The Lab Unlocked! Welcome to the secret laboratory!', {
      duration: 6000,
      style: {
        background: 'linear-gradient(90deg, #60a5fa, #818cf8, #a78bfa)',
        color: 'white',
        fontWeight: 'bold'
      }
    });

    saveUserActivity({
      ...userActivity,
      achievementsUnlocked: newAchievements
    });
  };

  const handleThemeToggleClick = () => {
    setThemeToggleClicks(prev => {
      const newCount = prev + 1;
      if (newCount === 7) {
        toast.success('🎵 Secret Mode Activated! All colors inverted!', {
          duration: 4000,
          style: {
            background: 'linear-gradient(90deg, #a78bfa, #818cf8, #60a5fa)',
            color: 'white',
            fontWeight: 'bold'
          }
        });
        // Trigger secret mode (you can implement this in your theme context)
        document.body.style.filter = 'invert(1) hue-rotate(180deg)';
        setTimeout(() => {
          document.body.style.filter = 'none';
        }, 10000); // Revert after 10 seconds
      }
      
      // Update user activity and check achievements
      const updatedActivity = {
        ...userActivity,
        themeToggleClicks: newCount
      };
      setUserActivity(updatedActivity);
      checkAchievements(updatedActivity);
      
      return newCount;
    });
  };

  const trackContactFormSubmission = async () => {
    const updatedActivity = {
      ...userActivity,
      contactFormSubmitted: true
    };
    setUserActivity(updatedActivity);
    checkAchievements(updatedActivity);
    await saveUserActivity(updatedActivity);
  };

  const trackAdminAccess = async () => {
    const updatedActivity = {
      ...userActivity,
      adminAccessed: true
    };
    setUserActivity(updatedActivity);
    checkAchievements(updatedActivity);
    await saveUserActivity(updatedActivity);
  };

  const trackLabUnlock = async () => {
    const updatedActivity = {
      ...userActivity,
      labUnlocked: true
    };
    setUserActivity(updatedActivity);
    checkAchievements(updatedActivity);
    await saveUserActivity(updatedActivity);
  };

  const getAchievementById = (id) => {
    return achievementDefinitions[id];
  };

  const getUnlockedAchievements = () => {
    return userActivity.achievementsUnlocked?.map(id => achievementDefinitions[id]).filter(Boolean) || [];
  };

  const getAchievementProgress = () => {
    const total = Object.keys(achievementDefinitions).length;
    const unlocked = userActivity.achievementsUnlocked?.length || 0;
    return { unlocked, total, percentage: Math.round((unlocked / total) * 100) };
  };

  const saveUserActivity = async (activityData) => {
    if (!db) return;
    
    try {
      const userRef = doc(db, 'userActivity', activityData.userId);
      await setDoc(userRef, {
        ...activityData,
        lastSeen: new Date().toISOString()
      }, { merge: true });
    } catch (error) {
      // Silently handle Firestore errors
    }
  };

  const setTotalProjectsCount = (count) => {
    setTotalProjects(count);
  };

  const value = {
    userActivity,
    progress,
    totalProjects,
    isLabUnlocked,
    achievements,
    totalPoints,
    newAchievements,
    trackProjectVisit,
    handleNameClick,
    handleThemeToggleClick,
    trackContactFormSubmission,
    trackAdminAccess,
    trackLabUnlock,
    getAchievementById,
    getUnlockedAchievements,
    getAchievementProgress,
    setTotalProjectsCount
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
}
