import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaProjectDiagram, FaUser, FaEnvelope, FaLock, FaFlask, FaFileAlt, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import { useSidebar } from '../contexts/SidebarContext';

const Sidebar = () => {
  const { isOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [isMobile, setIsMobile] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isLabUnlocked, handleNameClick } = useGamification();
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      closeSidebar();
    }
  }, [location, isMobile, closeSidebar]);

  const navItems = [
    { to: '/', icon: FaHome, label: 'Home' },
    { to: '/about', icon: FaUser, label: 'About' },
    { to: '/projects', icon: FaProjectDiagram, label: 'Projects' },
    { to: '/contact', icon: FaEnvelope, label: 'Contact' },
    { to: '/resume', icon: FaFileAlt, label: 'Resume' },
    { to: '/lab', icon: FaFlask, label: 'Lab', isSecret: true },
    { to: '/login', icon: FaLock, label: 'Admin' }
  ];

  const NavItem = ({ to, icon: Icon, label, isSecret = false }) => {
    if (isSecret && !isLabUnlocked) return null;
    
    return (
      <li>
        <NavLink 
          to={to} 
          className={({ isActive }) => 
            `group relative flex items-center p-4 my-2 rounded-xl transition-all duration-300 overflow-hidden ${
              isActive 
                ? 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative z-10 flex items-center space-x-3">
                <Icon className={`text-xl ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'}`} />
                <span className="font-medium">{label}</span>
              </div>
              
              {isActive && (
                <div className="absolute inset-0 opacity-0" />
              )}
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </>
          )}
        </NavLink>
      </li>
    );
  };

  return (
    <>
      {/* Menu Button - Mobile & Desktop */}
      <motion.button
        className="fixed top-6 left-6 z-50 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
        onClick={toggleSidebar}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaTimes className="text-xl text-gray-600 dark:text-gray-300" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaBars className="text-xl text-gray-600 dark:text-gray-300" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed inset-y-0 left-0 z-40 w-80 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex flex-col h-full">
              {/* Header with Collapse Button */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center space-x-3 cursor-pointer" onClick={handleNameClick}>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">SA</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sufi Hassan Asim</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">AI Engineer</p>
                  </div>
                </div>
                
                {/* Collapse Button */}
                <button
                  onClick={closeSidebar}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <FaTimes className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-6">
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <NavItem key={item.to} {...item} />
                  ))}
                </ul>
              </nav>

              {/* Theme Toggle */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-center space-x-3 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
                >
                  {theme === 'dark' ? (
                    <FaSun className="text-xl text-yellow-500" />
                  ) : (
                    <FaMoon className="text-xl text-blue-600" />
                  )}
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;