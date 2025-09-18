
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import { downloadResume } from '../utils/resumeDownload';
import AnimatedBorder from '../components/AnimatedBorder';
import AboutBento from '../components/AboutBento';
import { FaGraduationCap, FaTrophy, FaCode, FaLanguage, FaHeart, FaDownload, FaLinkedin, FaGithub, FaEnvelope, FaRocket, FaBrain, FaPalette, FaAward, FaUniversity, FaProjectDiagram, FaCogs, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const { isLabUnlocked } = useGamification();

  useEffect(() => {
    const getSettings = async () => {
      try {
        const settingsDoc = doc(db, 'settings', 'global');
        const settingsSnap = await getDoc(settingsDoc);
        if (settingsSnap.exists()) {
          setSettings(settingsSnap.data());
        }
      } catch (error) {
        // Handle error silently
      } finally {
        setLoading(false);
      }
    };

    getSettings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 border-4 border-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-400">Loading...</p>
        </motion.div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-cyan-400 mb-4">
            About Me
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        {/* AboutBento Interactive Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Interactive About Me
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Click and hover over the cards below to learn more about me
            </p>
          </div>
          <AboutBento
            textAutoHide={true}
            enableStars={false}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            particleCount={15}
            spotlightRadius={180}
            glowColor="#3b82f6"
          />
        </motion.div>

        {/* Detailed Information Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Profile Card */}
        <motion.div
            className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Neon border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
            <div className="text-center">
              <img
                src="/me.png"
                alt="Sufi Hassan Asim"
                className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-lg"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8Y2lyY2xlIGN4PSI2NCIgY3k9IjY0IiByPSI0OCIgZmlsbD0iIzYwYTVmYSIvPgo8dGV4dCB4PSI2NCIgeT0iNzAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNBPC90ZXh0Pgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMTI4IiB5Mj0iMTI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiM2MGE1ZmEiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTc4YmZhIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHN2Zz4K';
                }}
              />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sufi Hassan Asim</h2>
              <p className="text-lg text-cyan-600 dark:text-cyan-400 mb-4">AI Engineer & Machine Learning Specialist</p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot. 
                Passionate about creating intelligent solutions that make a difference in the world.
              </p>
            </div>
            </div>
        </motion.div>

          {/* Education Card */}
          <motion.div
            className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Neon border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
            <div className="flex items-center mb-6">
              <FaUniversity className="text-3xl text-blue-600 dark:text-blue-400 mr-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">Bachelor of Science in Artificial Intelligence</h4>
                <p className="text-blue-600 dark:text-blue-400 font-medium">COMSATS University Islamabad</p>
                <p className="text-gray-600 dark:text-gray-300">Expected Graduation: 2025</p>
                  </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h5 className="font-semibold text-gray-900 dark:text-white">Final Year Project</h5>
                <p className="text-gray-600 dark:text-gray-300">PIXIE – AI-Powered Assistant Robot</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">1st Place Winner, COMSATS Career Expo 2025</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Skills & Expertise</h2>
            <p className="text-gray-600 dark:text-gray-300">Technologies and tools I work with</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* AI/ML Skills */}
            <div className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300 hover:scale-105">
              {/* Neon border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
              <div className="flex items-center mb-4">
                <FaBrain className="text-2xl text-purple-600 dark:text-purple-400 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">AI & Machine Learning</h3>
              </div>
                  <div className="flex flex-wrap gap-2">
                    {['TensorFlow', 'PyTorch', 'OpenCV', 'YOLO', 'Computer Vision', 'NLP', 'Deep Learning', 'Reinforcement Learning'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                        {skill}
                  </span>
                    ))}
                  </div>
              </div>
            </div>

            {/* Web Development Skills */}
            <div className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300 hover:scale-105">
              {/* Neon border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
              <div className="flex items-center mb-4">
                <FaCode className="text-2xl text-blue-600 dark:text-blue-400 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Web Development</h3>
              </div>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'Firebase', 'JavaScript', 'Python', 'HTML/CSS', 'Tailwind CSS', 'Git'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                        {skill}
                  </span>
                    ))}
                  </div>
              </div>
            </div>

            {/* Tools & Technologies */}
            <div className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300 hover:scale-105">
              {/* Neon border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
              <div className="flex items-center mb-4">
                <FaCogs className="text-2xl text-green-600 dark:text-green-400 mr-3" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Tools & Technologies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Docker', 'AWS', 'Linux', 'Jupyter', 'VS Code', 'Figma', 'Postman', 'MongoDB'].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                    {skill}
                  </span>
                  ))}
                </div>
              </div>
            </div>
              </div>
          </motion.div>

        {/* Contact & Resume Section */}
                    <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <div className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300">
            {/* Neon border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Let's Connect</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Ready to work together? Let's discuss your next AI project!
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <a
                  href="mailto:hassanasim337@gmail.com"
                className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-300"
              >
                <FaEnvelope className="mr-2" />
                Email Me
                </a>
                <a
                  href="https://linkedin.com/in/sufi-hassan-asim"
                  target="_blank"
                  rel="noopener noreferrer"
                className="flex items-center px-6 py-3 bg-blue-700 text-white rounded-xl hover:bg-blue-800 transition-colors duration-300"
              >
                <FaLinkedin className="mr-2" />
                LinkedIn
                </a>
                <a
                  href="https://github.com/Hassan-asim"
                  target="_blank"
                  rel="noopener noreferrer"
                className="flex items-center px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors duration-300"
              >
                <FaGithub className="mr-2" />
                GitHub
                </a>
              </div>

              <motion.button
                onClick={downloadResume}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload className="mr-2" />
                Download Resume
              </motion.button>
            </div>
            </div>
      </motion.div>
      </div>
    </div>
  );
};

export default About;
