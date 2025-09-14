import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGamification } from '../contexts/GamificationContext';
import AnimatedBorder from '../components/AnimatedBorder';
import { FaFlask, FaCode, FaRocket, FaEye, FaBrain, FaRobot, FaGamepad, FaMusic } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Lab = () => {
  const { isLabUnlocked } = useGamification();
  const [secretMode, setSecretMode] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    if (!isLabUnlocked) {
      // Redirect to home if lab is not unlocked
      window.location.href = '/';
    }
  }, [isLabUnlocked]);

  if (!isLabUnlocked) {
    return null;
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

  const secretProjects = [
    {
      id: 1,
      title: "Generative AI Avatar Generator",
      description: "An advanced AI system that creates unique avatars using GANs and style transfer techniques.",
      status: "In Development",
      tech: ["PyTorch", "GANs", "Style Transfer", "React"],
      icon: <FaBrain className="text-4xl text-cyan" />
    },
    {
      id: 2,
      title: "RL-Controlled Drone Simulator",
      description: "A reinforcement learning environment for training autonomous drone navigation systems.",
      status: "Research Phase",
      tech: ["OpenAI Gym", "PyBullet", "TensorFlow", "Python"],
      icon: <FaRocket className="text-4xl text-violet" />
    },
    {
      id: 3,
      title: "Neural Style Transfer App",
      description: "Real-time artistic style transfer using convolutional neural networks.",
      status: "Prototype",
      tech: ["TensorFlow Lite", "React Native", "OpenCV", "JavaScript"],
      icon: <FaEye className="text-4xl text-indigo" />
    },
    {
      id: 4,
      title: "AI-Powered Game Engine",
      description: "A game engine with built-in AI capabilities for procedural content generation.",
      status: "Concept",
      tech: ["Unity", "C#", "ML-Agents", "Procedural Generation"],
      icon: <FaGamepad className="text-4xl text-purple" />
    }
  ];

  const toggleSecretMode = () => {
    setSecretMode(!secretMode);
    if (!secretMode) {
      document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    } else {
      document.body.style.filter = 'none';
    }
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    // Add ambient sound effect
    if (!audioEnabled) {
      toast.success('🔊 Ambient Lab Sounds Activated!', {
        duration: 3000,
        style: {
          background: 'linear-gradient(90deg, #a78bfa, #818cf8, #60a5fa)',
          color: 'white',
          fontWeight: 'bold'
        }
      });
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      {/* Secret Mode Toggle */}
      <motion.button
        onClick={toggleSecretMode}
        className="fixed top-4 right-4 z-50 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-2xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <FaFlask className="text-xl" />
      </motion.button>

      {/* Audio Toggle */}
      <motion.button
        onClick={toggleAudio}
        className="fixed top-4 right-20 z-50 w-12 h-12 bg-gradient-to-r from-cyan to-violet rounded-full flex items-center justify-center text-white shadow-2xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <FaMusic className="text-xl" />
      </motion.button>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={itemVariants}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <FaFlask className="text-8xl text-cyan" />
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan via-indigo to-violet bg-clip-text text-transparent">
            The Lab
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-600 max-w-3xl mx-auto">
            Welcome to my secret laboratory. Here are some of my unreleased projects and experimental work.
          </p>
        </motion.div>

        {/* Secret Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
        >
          {secretProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group"
            >
              <AnimatedBorder variant="accent">
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <motion.div
                      className="mr-4"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                    >
                      {project.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-soft-white dark:text-dark-charcoal mb-2">
                        {project.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        project.status === 'In Development' 
                          ? 'bg-yellow-500 text-white' 
                          : project.status === 'Research Phase'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 dark:text-gray-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        className="px-3 py-1 bg-gradient-to-r from-cyan to-violet text-white rounded-full text-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </AnimatedBorder>
            </motion.div>
          ))}
        </motion.div>

        {/* Behind the Scenes */}
        <motion.div variants={itemVariants} className="mb-16">
          <AnimatedBorder>
            <div className="p-8">
              <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                <FaRobot className="mr-4 text-cyan" />
                Behind the Scenes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan">COMSATS Expo 2025</h3>
                  <p className="text-gray-300 dark:text-gray-700 mb-4">
                    The journey of building PIXIE - The AI-Powered Assistant Robot that won 1st place at COMSATS Career Expo 2025.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-cyan rounded-full mr-3"></span>
                      6 months of development
                    </div>
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-cyan rounded-full mr-3"></span>
                      Integration of 5+ AI technologies
                    </div>
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-cyan rounded-full mr-3"></span>
                      Real-time voice processing
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan">Research & Development</h3>
                  <p className="text-gray-300 dark:text-gray-700 mb-4">
                    Ongoing research in reinforcement learning, computer vision, and natural language processing.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-violet rounded-full mr-3"></span>
                      Published 2 research papers
                    </div>
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-violet rounded-full mr-3"></span>
                      Open source contributions
                    </div>
                    <div className="flex items-center text-sm text-gray-400 dark:text-gray-600">
                      <span className="w-2 h-2 bg-violet rounded-full mr-3"></span>
                      AI community volunteering
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedBorder>
        </motion.div>

        {/* Interactive Code Snippets */}
        <motion.div variants={itemVariants}>
          <AnimatedBorder>
            <div className="p-8">
              <h2 className="text-3xl font-bold mb-6 text-soft-white dark:text-dark-charcoal flex items-center">
                <FaCode className="mr-4 text-cyan" />
                Interactive Code
              </h2>
              <div className="bg-gray-900 dark:bg-gray-100 rounded-lg p-6 overflow-x-auto">
                <pre className="text-green-400 dark:text-green-600 text-sm">
                  <code>{`# PIXIE AI Assistant - Core Algorithm
import tensorflow as tf
import cv2
import numpy as np

class PIXIEAssistant:
    def __init__(self):
        self.voice_model = self.load_voice_model()
        self.vision_model = self.load_vision_model()
        self.nlp_model = self.load_nlp_model()
    
    def process_input(self, audio, image):
        # Voice recognition
        text = self.voice_model.transcribe(audio)
        
        # Object detection
        objects = self.vision_model.detect(image)
        
        # Natural language understanding
        intent = self.nlp_model.understand(text)
        
        return self.generate_response(intent, objects)
    
    def generate_response(self, intent, objects):
        # AI-powered response generation
        response = self.nlp_model.generate(intent, objects)
        return response

# Initialize PIXIE
pixie = PIXIEAssistant()
print("PIXIE is ready to assist! 🤖")`}</code>
                </pre>
              </div>
            </div>
          </AnimatedBorder>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Lab;
