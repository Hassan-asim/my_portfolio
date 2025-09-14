
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import { downloadResume } from '../utils/resumeDownload';
import AnimatedBorder from '../components/AnimatedBorder';
import { FaGraduationCap, FaTrophy, FaCode, FaLanguage, FaHeart, FaDownload, FaLinkedin, FaGithub, FaEnvelope, FaRocket, FaBrain, FaPalette } from 'react-icons/fa';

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
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan via-indigo to-violet bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-600 max-w-3xl mx-auto">
            Get to know the person behind the code
          </p>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
          variants={itemVariants}
        >
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <img
                src="/me.png"
                alt="Sufi Hassan Asim"
                className="w-64 h-64 rounded-full object-cover mx-auto lg:mx-0 shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/256x256/60a5fa/ffffff?text=SA';
                }}
              />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-r from-cyan to-violet rounded-full flex items-center justify-center">
                <FaCode className="text-2xl text-white" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <AnimatedBorder>
              <div>
                <h2 className="text-3xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Sufi Hassan Asim</h2>
                <p className="text-xl text-cyan mb-4">AI Engineer & Machine Learning Specialist</p>
                <p className="text-gray-300 dark:text-gray-700 leading-relaxed">
                  {settings?.summary || "An innovative and results-driven AI Engineer and Machine Learning Specialist with hands-on expertise in developing, deploying, and optimizing AI-powered solutions. Passionate about creating intelligent systems that solve real-world problems."}
                </p>
              </div>
            </AnimatedBorder>
          </div>
        </motion.div>

        {/* Education */}
        {settings?.education && (
          <motion.div variants={itemVariants} className="mb-16">
            <AnimatedBorder>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                  <FaGraduationCap className="mr-4 text-cyan" />
                  Education
                </h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-cyan pl-6">
                    <h3 className="text-xl font-bold text-soft-white dark:text-dark-charcoal">
                      {settings.education.degree}
                    </h3>
                    <p className="text-lg text-cyan">{settings.education.university}</p>
                    <p className="text-gray-400 dark:text-gray-600">Graduation: {settings.education.graduationYear}</p>
                    {settings.education.fyp && (
                      <p className="text-gray-300 dark:text-gray-700 mt-2">
                        <strong>Final Year Project:</strong> {settings.education.fyp}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedBorder>
          </motion.div>
        )}

        {/* Skills & Technologies */}
        <motion.div variants={itemVariants} className="mb-16">
          <AnimatedBorder>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal">Skills & Technologies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan">AI & Machine Learning</h3>
                  <div className="flex flex-wrap gap-2">
                    {['TensorFlow', 'PyTorch', 'OpenCV', 'YOLO', 'Computer Vision', 'NLP', 'Deep Learning', 'Reinforcement Learning'].map((skill, index) => (
                      <motion.span
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-cyan to-violet text-white rounded-full text-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan">Web Development</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'Firebase', 'JavaScript', 'Python', 'HTML/CSS', 'Tailwind CSS', 'Git'].map((skill, index) => (
                      <motion.span
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-cyan to-violet text-white rounded-full text-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedBorder>
        </motion.div>

        {/* Certifications */}
        {settings?.certifications && settings.certifications.length > 0 && (
          <motion.div variants={itemVariants} className="mb-16">
            <AnimatedBorder>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                  <FaTrophy className="mr-4 text-cyan" />
                  Certifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {settings.certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-gray-700 dark:bg-gray-200 rounded-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <p className="text-soft-white dark:text-dark-charcoal font-semibold">{cert}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedBorder>
          </motion.div>
        )}

        {/* Languages */}
        {settings?.languages && settings.languages.length > 0 && (
          <motion.div variants={itemVariants} className="mb-16">
            <AnimatedBorder>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                  <FaLanguage className="mr-4 text-cyan" />
                  Languages
                </h2>
                <div className="flex flex-wrap gap-4">
                  {settings.languages.map((lang, index) => (
                    <motion.div
                      key={index}
                      className="px-4 py-2 bg-gray-700 dark:bg-gray-200 rounded-full text-soft-white dark:text-dark-charcoal"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {lang}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedBorder>
          </motion.div>
        )}

        {/* Hobbies */}
        {settings?.hobbies && settings.hobbies.length > 0 && (
          <motion.div variants={itemVariants} className="mb-16">
            <AnimatedBorder>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                  <FaHeart className="mr-4 text-cyan" />
                  Hobbies & Interests
                </h2>
                <div className="flex flex-wrap gap-4">
                  {settings.hobbies.map((hobby, index) => (
                    <motion.div
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-cyan to-violet text-white rounded-full"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {hobby}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedBorder>
          </motion.div>
        )}

        {/* Contact & Social */}
        <motion.div variants={itemVariants} className="mb-16">
          <AnimatedBorder>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal">Let's Connect</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a
                  href="mailto:hassanasim337@gmail.com"
                  className="flex items-center p-4 bg-gray-700 dark:bg-gray-200 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors duration-300"
                >
                  <FaEnvelope className="text-2xl mr-4 text-cyan" />
                  <div>
                    <p className="font-semibold text-soft-white dark:text-dark-charcoal">Email</p>
                    <p className="text-sm text-gray-400 dark:text-gray-600">hassanasim337@gmail.com</p>
                  </div>
                </a>
                <a
                  href="https://linkedin.com/in/sufi-hassan-asim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-gray-700 dark:bg-gray-200 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors duration-300"
                >
                  <FaLinkedin className="text-2xl mr-4 text-cyan" />
                  <div>
                    <p className="font-semibold text-soft-white dark:text-dark-charcoal">LinkedIn</p>
                    <p className="text-sm text-gray-400 dark:text-gray-600">Professional Network</p>
                  </div>
                </a>
                <a
                  href="https://github.com/Hassan-asim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-gray-700 dark:bg-gray-200 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors duration-300"
                >
                  <FaGithub className="text-2xl mr-4 text-cyan" />
                  <div>
                    <p className="font-semibold text-soft-white dark:text-dark-charcoal">GitHub</p>
                    <p className="text-sm text-gray-400 dark:text-gray-600">Code Repository</p>
                  </div>
                </a>
              </div>
            </div>
          </AnimatedBorder>
        </motion.div>

        {/* Resume Download */}
        <motion.div variants={itemVariants} className="text-center">
          <AnimatedBorder>
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Download Resume</h2>
              <p className="text-gray-400 dark:text-gray-600 mb-6">
                Get a copy of my detailed resume
              </p>
              <motion.button
                onClick={downloadResume}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan to-violet text-white font-bold rounded-full text-lg shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload className="mr-2" />
                Download Resume
              </motion.button>
            </div>
          </AnimatedBorder>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
