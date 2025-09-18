import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTrophy, FaCode, FaBrain, FaRocket, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import { downloadResume } from '../utils/resumeDownload';

const Section = ({ title, children, icon }) => (
  <motion.section 
    className="mb-8"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <div className="flex items-center mb-4">
      {icon && <span className="text-2xl text-cyan-500 mr-3">{icon}</span>}
      <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 border-b-2 border-cyan-500 pb-2">{title}</h2>
    </div>
    {children}
  </motion.section>
);

const Pill = ({ text, color = "blue" }) => {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    purple: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    orange: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    pink: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200"
  };
  
  return (
    <motion.span 
      className={`inline-block rounded-full px-4 py-2 text-sm font-semibold mr-2 mb-2 ${colorClasses[color]}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {text}
    </motion.span>
  );
};

const ResumePage = () => {
  const skills = {
    "AI & Machine Learning": ["TensorFlow", "PyTorch", "OpenCV", "YOLOv5", "NLP", "Computer Vision", "Deep Learning", "LLMs", "Agentic AI", "Prompt Engineering"],
    "Programming": ["Python", "JavaScript", "Java", "C++", "React", "Node.js", "Django", "FastAPI"],
    "Data Science": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "Data Analysis", "Feature Engineering"],
    "Tools & Cloud": ["Git", "Docker", "AWS", "Firebase", "MongoDB", "MySQL", "Postman", "Jupyter"],
    "Design": ["Figma", "Adobe Illustrator", "Photoshop", "UI/UX Design", "Wireframing"]
  };

  const projects = [
    {
      title: "PIXIE - AI-Powered Assistant Robot",
      description: "Winner of COMSATS Career Expo 2025. Advanced AI integration with robotics featuring real-time voice processing and response capabilities.",
      technologies: ["Python", "TensorFlow", "OpenCV", "NLP", "Robotics"],
      achievement: "1st Place Winner"
    },
    {
      title: "Computer Vision Applications",
      description: "Developed multiple computer vision solutions including facial recognition, object detection, and gesture recognition systems.",
      technologies: ["OpenCV", "YOLOv5", "Python", "Deep Learning"],
      achievement: "Production Ready"
    },
    {
      title: "NLP Chatbot System",
      description: "Built intelligent chatbot using advanced NLP techniques with context awareness and multi-language support.",
      technologies: ["Python", "NLP", "Transformers", "Rasa", "LangChain"],
      achievement: "High Performance"
    }
  ];

  const experience = [
    {
      title: "Freelance AI Engineer",
      period: "2023 - Present",
      description: "Developing AI-powered solutions for various clients, implementing machine learning models, and creating web applications with modern technologies.",
      achievements: ["Delivered 15+ AI projects", "100% client satisfaction", "Advanced ML model deployment"]
    },
    {
      title: "AI Research Assistant",
      period: "2024 - Present",
      description: "Conducting research in artificial intelligence and machine learning, focusing on computer vision and natural language processing applications.",
      achievements: ["Published research papers", "Mentored junior developers", "Led AI workshops"]
    }
  ];

  const education = [
    {
      degree: "Bachelor's in Computer Science",
      institution: "COMSATS University Islamabad",
      period: "2021 - 2025",
      achievements: ["Expected Graduation: 2025", "GPA: 3.8/4.0", "Dean's List"]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 dark:bg-blue-300 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header with Download Button */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <motion.button
              onClick={downloadResume}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <FaDownload />
                Download Resume
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: '0%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-cyan-400 mb-4"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            SUFI HASSAN ASIM
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            AI Engineer & Machine Learning Specialist
          </motion.p>

          {/* Contact Info */}
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-6 text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-blue-500" />
              <a href="mailto:hassanasim337@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                hassanasim337@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FaPhone className="text-blue-500" />
              <a href="tel:+923305241433" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                +92-330-5241433
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-500" />
              <span>Islamabad, Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <FaLinkedin className="text-blue-500" />
              <a href="https://linkedin.com/in/sufi-hassan-asim" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FaGithub className="text-blue-500" />
              <a href="https://github.com/Hassan-asim" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Summary */}
            <Section title="Professional Summary" icon={<FaBrain />}>
              <motion.p 
                className="text-gray-700 dark:text-gray-300 leading-relaxed"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Innovative AI Engineer and Machine Learning Specialist with expertise in developing, deploying, and optimizing AI-powered solutions. 
                Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot. Passionate about creating intelligent solutions 
                that make a difference in the world of artificial intelligence and machine learning.
              </motion.p>
            </Section>

            {/* Experience */}
            <Section title="Experience" icon={<FaBriefcase />}>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-xl p-6 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    {/* Neon border effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                      <span className="text-sm text-blue-600 dark:text-blue-400 font-semibold">{exp.period}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement, i) => (
                        <Pill key={i} text={achievement} color="green" />
                      ))}
                    </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>

            {/* Projects */}
            <Section title="Featured Projects" icon={<FaRocket />}>
              <div className="space-y-6">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-xl p-6 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    {/* Neon border effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
                      <span className="text-sm text-green-600 dark:text-green-400 font-semibold bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full">
                        {project.achievement}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Pill key={i} text={tech} color="blue" />
                      ))}
                    </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Skills */}
            <Section title="Skills" icon={<FaCode />}>
              <div className="space-y-4">
                {Object.entries(skills).map(([category, skillList], index) => (
                  <motion.div
                    key={category}
                    className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-xl p-4 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {/* Neon border effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">{category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill, i) => (
                        <Pill key={i} text={skill} color={index % 2 === 0 ? "purple" : "orange"} />
                      ))}
                    </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>

            {/* Education */}
            <Section title="Education" icon={<FaGraduationCap />}>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-gray-800 backdrop-blur-xl rounded-xl p-4 shadow-2xl border-2 border-gray-300 dark:border-cyan-600 relative overflow-hidden group hover:border-cyan-500 dark:hover:border-cyan-400 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    {/* Neon border effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/40 via-blue-500/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{edu.degree}</h4>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{edu.institution}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{edu.period}</p>
                    <div className="mt-2">
                      {edu.achievements.map((achievement, i) => (
                        <Pill key={i} text={achievement} color="pink" />
                      ))}
                    </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>

            {/* Achievements */}
            <Section title="Achievements" icon={<FaTrophy />}>
              <motion.div
                className="bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900 dark:to-orange-900 rounded-xl p-4 shadow-lg border border-yellow-200 dark:border-yellow-700"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex items-center mb-3">
                  <FaTrophy className="text-yellow-600 dark:text-yellow-400 text-2xl mr-3" />
                  <h4 className="font-bold text-yellow-800 dark:text-yellow-200">1st Place Winner</h4>
                </div>
                <p className="text-yellow-700 dark:text-yellow-300 font-semibold">COMSATS Career Expo 2025</p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1">PIXIE - AI-Powered Assistant Robot</p>
              </motion.div>
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;