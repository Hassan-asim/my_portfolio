import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import AnimatedBorder from '../components/AnimatedBorder';
import { FaGithub, FaExternalLinkAlt, FaTrophy, FaCode, FaFilter, FaSearch, FaStar, FaEye, FaHeart, FaShare, FaCalendar, FaTag, FaRocket, FaBrain, FaPalette, FaMobile, FaDesktop } from 'react-icons/fa';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [viewMode, setViewMode] = useState('grid');
  const { theme } = useTheme();
  const { trackProjectVisit, setTotalProjectsCount } = useGamification();

  // Sample projects data for demonstration
  const sampleProjects = [
    {
      id: '1',
      title: 'PIXIE - AI-Powered Assistant Robot',
      description: 'Winner of COMSATS Career Expo 2025. Advanced AI integration with robotics featuring real-time voice processing and response capabilities.',
      imageUrl: '/me.png',
      projectUrl: 'https://github.com/Hassan-asim/pixie-robot',
      githubUrl: 'https://github.com/Hassan-asim/pixie-robot',
      techStack: ['Python', 'TensorFlow', 'OpenCV', 'NLP', 'Robotics'],
      category: 'AI/ML',
      isFeatured: true,
      featured: true,
      order: 1,
      createdAt: '2025-01-15',
      views: 1250,
      likes: 89
    },
    {
      id: '2',
      title: 'Computer Vision Applications',
      description: 'Developed multiple computer vision solutions including facial recognition, object detection, and gesture recognition systems.',
      imageUrl: '/me.png',
      projectUrl: 'https://github.com/Hassan-asim/computer-vision',
      githubUrl: 'https://github.com/Hassan-asim/computer-vision',
      techStack: ['OpenCV', 'YOLOv5', 'Python', 'Deep Learning'],
      category: 'Computer Vision',
      isFeatured: true,
      featured: false,
      order: 2,
      createdAt: '2024-12-20',
      views: 890,
      likes: 67
    },
    {
      id: '3',
      title: 'NLP Chatbot System',
      description: 'Built intelligent chatbot using advanced NLP techniques with context awareness and multi-language support.',
      imageUrl: '/me.png',
      projectUrl: 'https://github.com/Hassan-asim/nlp-chatbot',
      githubUrl: 'https://github.com/Hassan-asim/nlp-chatbot',
      techStack: ['Python', 'NLP', 'Transformers', 'Rasa', 'LangChain'],
      category: 'NLP',
      isFeatured: false,
      featured: false,
      order: 3,
      createdAt: '2024-11-15',
      views: 650,
      likes: 45
    },
    {
      id: '4',
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website built with React, featuring animations, 3D effects, and interactive elements.',
      imageUrl: '/me.png',
      projectUrl: 'https://sufihassanasim.com',
      githubUrl: 'https://github.com/Hassan-asim/portfolio',
      techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'Firebase'],
      category: 'Web Development',
      isFeatured: false,
      featured: false,
      order: 4,
      createdAt: '2024-10-01',
      views: 2100,
      likes: 156
    },
    {
      id: '5',
      title: 'Machine Learning Dashboard',
      description: 'Interactive dashboard for visualizing machine learning model performance and data analysis.',
      imageUrl: '/me.png',
      projectUrl: 'https://github.com/Hassan-asim/ml-dashboard',
      githubUrl: 'https://github.com/Hassan-asim/ml-dashboard',
      techStack: ['Python', 'Streamlit', 'Pandas', 'Matplotlib', 'Scikit-learn'],
      category: 'Data Science',
      isFeatured: false,
      featured: false,
      order: 5,
      createdAt: '2024-09-10',
      views: 720,
      likes: 52
    },
    {
      id: '6',
      title: 'Mobile AI App',
      description: 'Cross-platform mobile application with AI features including image recognition and voice commands.',
      imageUrl: '/me.png',
      projectUrl: 'https://github.com/Hassan-asim/mobile-ai-app',
      githubUrl: 'https://github.com/Hassan-asim/mobile-ai-app',
      techStack: ['Flutter', 'TensorFlow Lite', 'Dart', 'Firebase'],
      category: 'Mobile Development',
      isFeatured: false,
      featured: false,
      order: 6,
      createdAt: '2024-08-25',
      views: 580,
      likes: 38
    }
  ];

  useEffect(() => {
    const getProjects = async () => {
      try {
        if (db) {
          const projectsCollectionRef = collection(db, 'projects');
          const q = query(projectsCollectionRef, orderBy('order', 'asc'));
          const data = await getDocs(q);
          const projectsData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
          setProjects(projectsData.length > 0 ? projectsData : sampleProjects);
        } else {
          setProjects(sampleProjects);
        }
        setTotalProjectsCount(sampleProjects.length);
      } catch (error) {
        setProjects(sampleProjects);
        setTotalProjectsCount(sampleProjects.length);
      } finally {
        setLoading(false);
      }
    };
    getProjects();
  }, [setTotalProjectsCount]);

  const categories = ['all', ...new Set(projects.map(p => p.category).filter(Boolean))];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.title.localeCompare(b.title);
      case 'views':
        return (b.views || 0) - (a.views || 0);
      case 'likes':
        return (b.likes || 0) - (a.likes || 0);
      case 'featured':
        return b.featured - a.featured;
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  const getCategoryIcon = (category) => {
    const icons = {
      'AI/ML': FaBrain,
      'Computer Vision': FaEye,
      'NLP': FaCode,
      'Web Development': FaDesktop,
      'Mobile Development': FaMobile,
      'Data Science': FaRocket,
      'Design': FaPalette
    };
    const Icon = icons[category] || FaCode;
    return <Icon className="w-4 h-4" />;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'AI/ML': 'from-purple-500 to-pink-500',
      'Computer Vision': 'from-blue-500 to-cyan-500',
      'NLP': 'from-green-500 to-emerald-500',
      'Web Development': 'from-orange-500 to-red-500',
      'Mobile Development': 'from-indigo-500 to-purple-500',
      'Data Science': 'from-teal-500 to-blue-500',
      'Design': 'from-pink-500 to-rose-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300">Loading projects...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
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
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore my collection of AI, machine learning, and web development projects
          </p>
        </motion.div>

        {/* Filters and Controls */}
        <motion.div
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 mb-8 shadow-xl border border-gray-200/50 dark:border-gray-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-wrap gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 min-w-64">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <FaFilter className="text-gray-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="views">Sort by Views</option>
                <option value="likes">Sort by Likes</option>
                <option value="featured">Sort by Featured</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  viewMode === 'grid' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                <FaDesktop />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all duration-300 ${
                  viewMode === 'list' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                <FaMobile />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {sortedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <AnimatedBorder>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxMDAiIHI9IjUwIiBmaWxsPSIjNjBhNWZhIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTEwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5QUk9KRUNUPC90ZXh0Pgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iNDAwIiB5Mj0iMjAwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiM2MGE1ZmEiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTc4YmZhIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHN2Zz4K';
                        }}
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                          <FaStar className="w-3 h-3" />
                          Featured
                        </div>
                      )}
                      
                      {/* Category Badge */}
                      <div className={`absolute top-4 right-4 bg-gradient-to-r ${getCategoryColor(project.category)} text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1`}>
                        {getCategoryIcon(project.category)}
                        {project.category}
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaGithub className="w-4 h-4" />
                        </motion.a>
                        <motion.a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/90 dark:bg-gray-800/90 rounded-full text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaExternalLinkAlt className="w-4 h-4" />
                        </motion.a>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                          {project.title}
                        </h3>
                        {project.isFeatured && (
                          <FaTrophy className="text-yellow-500 w-5 h-5" />
                        )}
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack.slice(0, 4).map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm font-medium">
                            +{project.techStack.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <FaEye className="w-4 h-4" />
                            <span>{project.views || 0}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaHeart className="w-4 h-4" />
                            <span>{project.likes || 0}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaCalendar className="w-4 h-4" />
                          <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedBorder>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {sortedProjects.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCode className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No projects found</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Try adjusting your search or filter criteria
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Projects;