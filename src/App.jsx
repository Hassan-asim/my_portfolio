import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { GamificationProvider } from './contexts/GamificationContext';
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

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <GamificationProvider>
          <Router>
            <div className="flex min-h-screen">
              <Sidebar />
              <main className="flex-grow">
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
              </main>
            </div>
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
        </GamificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;