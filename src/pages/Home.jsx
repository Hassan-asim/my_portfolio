import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import Squares from '../components/Squares';
import TypingAnimation from '../components/TypingAnimation';
import { ScrollVelocity } from '../components/ScrollVelocity';
import { downloadResume } from '../utils/resumeDownload';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaCode, FaRocket, FaBrain, FaPalette } from 'react-icons/fa';

const Home = () => {
  const { theme } = useTheme();
  const { setTotalProjectsCount } = useGamification();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -50]);

  useEffect(() => {
    setTotalProjectsCount(13);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setTotalProjectsCount]);

  const floatingElements = [
    { icon: FaCode, delay: 0, x: 10, y: 20 },
    { icon: FaRocket, delay: 0.5, x: 85, y: 15 },
    { icon: FaBrain, delay: 1, x: 15, y: 80 },
    { icon: FaPalette, delay: 1.5, x: 80, y: 75 }
  ];

  return (
    <div className="min-h-screen overflow-hidden relative bg-white dark:bg-gray-900">
      {/* Squares Background - Full Coverage */}
      <div 
        className="fixed inset-0 z-0" 
            style={{
          width: '100vw', 
          height: '100vh',
          position: 'fixed',
          top: 0,
          left: 0,
          overflow: 'hidden'
        }}
      >
        <Squares 
          speed={0.5} 
          squareSize={25}
          direction='diagonal' // up, down, left, right, diagonal
          borderColor='#666'
          hoverFillColor='#222'
        />
      </div>



      {/* Main Content - Desktop */}
      <div className="hidden lg:block absolute inset-0">
      <motion.div
          className="relative z-20 container mx-auto px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="relative min-h-screen">
          {/* Text Content - Full Width */}
          <motion.div
            className="space-y-8 max-w-4xl"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Greeting */}
            <motion.div
              className="space-y-4 relative"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              
              <motion.h2
                className="text-2xl md:text-3xl font-medium text-gray-800 dark:text-white relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <TypingAnimation 
                  text="Hello, I'm" 
                  speed={50}
                  className="text-gray-800 dark:text-white drop-shadow-lg"
                />
              </motion.h2>
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-white relative z-10 drop-shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <TypingAnimation 
                  text="Sufi Hassan Asim" 
                  speed={30}
                  className="text-gray-800 dark:text-white drop-shadow-2xl"
                />
              </motion.h1>
              <motion.div
                className="text-2xl md:text-3xl font-semibold text-cyan-600 dark:text-cyan-400 relative z-10"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 2.5 }}
              >
                <TypingAnimation 
                  text="AI Engineer & ML Specialist" 
                  speed={30}
                  className="text-cyan-600 dark:text-cyan-400 drop-shadow-lg"
                />
              </motion.div>
            </motion.div>

            {/* Description */}
            <motion.div
              className="relative"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 3.5 }}
            >
              <p className="text-lg md:text-xl text-gray-700 dark:text-white leading-relaxed max-w-lg relative z-10 drop-shadow-lg">
                <TypingAnimation 
                  text="Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot. Passionate about creating intelligent solutions that make a difference." 
                  speed={20}
                  className="text-gray-700 dark:text-white drop-shadow-lg"
                />
              </p>
            </motion.div>



            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.button
                onClick={downloadResume}
                className="group relative px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all duration-300 border-2 border-blue-500 hover:border-blue-400 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center gap-2">
                  <FaDownload />
                  <span className="hidden sm:inline">Download Resume</span>
                  <span className="sm:hidden">Resume</span>
                </span>
              </motion.button>
              
              <motion.a
                href="/projects"
                className="group px-6 py-3 sm:px-8 sm:py-4 border-2 border-gray-800 dark:border-white text-gray-800 dark:text-white rounded-full font-semibold text-base sm:text-lg hover:bg-gray-800 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="hidden sm:inline">View My Work</span>
                <span className="sm:hidden">Projects</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              {[
                { icon: FaGithub, href: 'https://github.com/Hassan-asim', label: 'GitHub' },
                { icon: FaLinkedin, href: 'https://linkedin.com/in/sufi-hassan-asim', label: 'LinkedIn' },
                { icon: FaEnvelope, href: 'mailto:hassanasim337@gmail.com', label: 'Email' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                >
                  <social.icon className="text-2xl text-gray-600 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Creative Profile Section - Center Right */}
          <motion.div
            className="fixed top-1/4 right-8 z-30 transform -translate-y-1/2"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              {/* Floating Tech Elements */}
              <motion.div
                className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-80 blur-sm"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
                <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-80 blur-sm"
                  animate={{
                  rotate: [360, 0],
                  scale: [1, 0.8, 1],
                  }}
                  transition={{
                  duration: 6,
                    repeat: Infinity,
                  ease: "linear"
                  }}
                />
                
              {/* Main Profile Container */}
                <motion.div
                className="relative w-96 h-[32rem] bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl border-2 border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden"
                  style={{
                  transform: `perspective(1000px) rotateX(${mousePosition.y * 0.005}deg) rotateY(${mousePosition.x * 0.005}deg)`,
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15), 0 0 100px rgba(59, 130, 246, 0.1)'
                }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 2,
                  rotateX: 2,
                  boxShadow: '0 35px 70px rgba(0, 0, 0, 0.2), 0 0 120px rgba(59, 130, 246, 0.15)'
                }}
                  transition={{ duration: 0.3 }}
              >
                {/* Tech Header Strip */}
                <div className="h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"></div>
                
                {/* Profile Content */}
                <div className="p-8">
                  {/* Profile Image with Tech Frame */}
                  <div className="relative mb-6 flex justify-center">
                    <motion.div 
                      className="relative w-64 h-64 rounded-2xl overflow-hidden border-4 border-gray-800 dark:border-gray-200 shadow-xl"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                >
                  <img
                    src="/me.png"
                    alt="Sufi Hassan Asim"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIyMDAiIHI9IjE1MCIgZmlsbD0iIzYwYTVmYSIvPgo8dGV4dCB4PSIyMDAiIHk9IjIyMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U1VGSVw8L3RleHQ+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImdyYWRpZW50IiB4MT0iMCIgeTE9IjAiIHgyPSI0MDAiIHkyPSI0MDAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzYwYTVmYSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNhNzhiZmEiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K';
                    }}
                  />
                  
                      {/* Tech Corner Elements */}
                      <div className="absolute top-2 right-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <div className="absolute bottom-2 left-2 w-4 h-4 bg-purple-400 rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                      </div>
                </motion.div>
                  </div>
                  
                  {/* Name and Title */}
                  <div className="text-center mb-6">
                    <motion.h3 
                      className="text-2xl font-bold text-gray-800 dark:text-white mb-2"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      SUFI HASSAN ASIM
                    </motion.h3>
                    <p className="text-lg text-cyan-600 dark:text-cyan-400 font-semibold">AI Engineer & ML Specialist</p>
                  </div>
                  
                  {/* Tech Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">5+</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Years Exp</div>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-xl text-center">
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">50+</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Projects</div>
                    </div>
                  </div>
                  
                  {/* Tech Skills Pills */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['AI/ML', 'Python', 'React', 'Node.js'].map((skill, index) => (
                      <motion.span
                        key={skill}
                        className="px-3 py-1 bg-gradient-to-r from-cyan-100 to-blue-100 dark:from-cyan-900 dark:to-blue-900 text-cyan-700 dark:text-cyan-300 text-xs font-semibold rounded-full"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                {/* Tech Footer */}
                <div className="bg-gray-800 dark:bg-gray-900 p-4">
                  <div className="flex justify-center space-x-4">
                    <a
                      href="https://github.com/Hassan-asim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-300"
                    >
                      <FaGithub className="text-white text-xl" />
                    </a>
                    <a
                      href="https://linkedin.com/in/sufi-hassan-asim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-300"
                    >
                      <FaLinkedin className="text-white text-xl" />
                    </a>
                    <a
                      href="mailto:hassanasim337@gmail.com"
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors duration-300"
                    >
                      <FaEnvelope className="text-white text-xl" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>


        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
        </motion.div>
      </div>

      {/* Mobile Content */}
      <motion.div
        className="lg:hidden relative z-20 container mx-auto px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Side - Text Content */}
          <motion.div
            className="space-y-8"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Greeting */}
            <motion.div
              className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Hello, I'm
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Sufi Hassan Asim
            </motion.h1>

            {/* Title */}
            <motion.div
              className="text-2xl md:text-4xl font-semibold text-cyan-600 dark:text-cyan-400"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              AI Engineer & Machine Learning Specialist
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot. 
              Passionate about creating intelligent solutions that make a difference.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Link
                to="/projects"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                View My Work
              </Link>
              <button
                onClick={downloadResume}
                className="px-8 py-4 border-2 border-gray-800 dark:border-gray-300 text-gray-800 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-300 hover:text-white dark:hover:text-gray-800 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <FaDownload className="text-lg" />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex space-x-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <a
                href="https://github.com/Hassan-asim"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/sufi-hassan-asim"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:hassanasim337@gmail.com"
                className="text-2xl text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
              >
                <FaEnvelope />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              <motion.div
                className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img
                  src="/me.png"
                  alt="Sufi Hassan Asim"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-80 blur-sm"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-80 blur-sm"
                animate={{
                  rotate: [360, 0],
                  scale: [1, 0.9, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;