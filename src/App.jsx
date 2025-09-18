import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { GamificationProvider } from './contexts/GamificationContext';
import { SidebarProvider, useSidebar } from './contexts/SidebarContext';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import Resume from './pages/Resume';
import Lab from './pages/Lab';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Sidebar from './components/Sidebar';
import PrivateRoute from './components/PrivateRoute';
import Preloader from './components/Preloader';
import dataCacheService from './services/dataCacheService';
import { motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';

const MainContent = () => {
  const { isOpen } = useSidebar();
  
  return (
    <motion.main 
      className="flex-grow transition-all duration-300 ease-in-out"
      animate={{ 
        marginLeft: isOpen ? '320px' : '0px',
        width: isOpen ? 'calc(100% - 320px)' : '100%'
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <PrivateRoute>
            <Admin />
          </PrivateRoute>
        } />
      </Routes>
    </motion.main>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

const AppContent = () => {
  const { theme } = useTheme();

  // Apply theme to document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <AuthProvider>
      <GamificationProvider>
        <SidebarProvider>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <div className={`flex min-h-screen bg-white dark:bg-gray-900 ${theme === 'dark' ? 'dark' : ''}`}>
              <Sidebar />
              <MainContent />
            </div>
            <Analytics />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'linear-gradient(90deg, #60a5fa, #818cf8, #a78bfa)',
                  color: 'white',
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(96, 165, 250, 0.3)'
                }
              }}
            />
          </Router>
        </SidebarProvider>
      </GamificationProvider>
    </AuthProvider>
  );
};

export default App;