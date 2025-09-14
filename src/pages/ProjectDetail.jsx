import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import AnimatedBorder from '../components/AnimatedBorder';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaCalendarAlt, FaCode, FaTrophy } from 'react-icons/fa';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { theme } = useTheme();
  const { trackProjectVisit } = useGamification();

  useEffect(() => {
    const getProject = async () => {
      try {
        const projectDoc = doc(db, 'projects', id);
        const projectSnap = await getDoc(projectDoc);
        
        if (projectSnap.exists()) {
          setProject({ ...projectSnap.data(), id: projectSnap.id });
          trackProjectVisit(id);
        } else {
          setError('Project not found');
        }
      } catch (err) {
        setError('Failed to load project');
      } finally {
        setLoading(false);
      }
    };

    getProject();
  }, [id, trackProjectVisit]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 border-4 border-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-400">Loading project...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !project) {
    return <Navigate to="/projects" replace />;
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Back Button */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center text-cyan hover:text-violet transition-colors duration-300"
          >
            <FaArrowLeft className="mr-2" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan via-indigo to-violet bg-clip-text text-transparent">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="text-xl text-gray-400 dark:text-gray-600 mb-6">
                {project.subtitle}
              </p>
            )}
            
            {/* Project Meta */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              {project.createdAt && (
                <div className="flex items-center">
                  <FaCalendarAlt className="mr-2" />
                  {formatDate(project.createdAt)}
                </div>
              )}
              {project.category && (
                <div className="flex items-center">
                  <FaCode className="mr-2" />
                  {project.category}
                </div>
              )}
              {project.isFeatured && (
                <div className="flex items-center text-yellow-500">
                  <FaTrophy className="mr-2" />
                  Featured Project
                </div>
              )}
            </div>
          </div>

          {/* Project Image */}
          <div className="relative overflow-hidden rounded-2xl mb-8">
            <img
              src={project.imageUrl || '/placeholder-project.jpg'}
              alt={project.title}
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        </motion.div>

        {/* Project Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <AnimatedBorder>
              <div>
                <h2 className="text-2xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">About This Project</h2>
                <p className="text-gray-300 dark:text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </AnimatedBorder>

            {/* Tech Stack */}
            {project.techStack && project.techStack.length > 0 && (
              <AnimatedBorder>
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Technologies Used</h2>
                  <div className="flex flex-wrap gap-3">
                    {project.techStack.map((tech, index) => (
                      <motion.span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-cyan to-violet text-white rounded-full font-semibold"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </AnimatedBorder>
            )}

            {/* Video Demo */}
            {project.videoUrl && (
              <AnimatedBorder>
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Demo Video</h2>
                  <div className="relative aspect-video rounded-xl overflow-hidden">
                    <video
                      src={project.videoUrl}
                      controls
                      className="w-full h-full object-cover"
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </AnimatedBorder>
            )}

            {/* GIF Demo */}
            {project.demoGifUrl && (
              <AnimatedBorder>
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Project Demo</h2>
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={project.demoGifUrl}
                      alt={`${project.title} demo`}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </AnimatedBorder>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <AnimatedBorder>
              <div>
                <h3 className="text-xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Project Links</h3>
                <div className="space-y-4">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 bg-gray-700 dark:bg-gray-200 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors duration-300"
                    >
                      <FaGithub className="text-2xl mr-4 text-cyan" />
                      <div>
                        <p className="font-semibold text-soft-white dark:text-dark-charcoal">GitHub Repository</p>
                        <p className="text-sm text-gray-400 dark:text-gray-600">View source code</p>
                      </div>
                    </a>
                  )}
                  
                  {project.deploymentLink && (
                    <a
                      href={project.deploymentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-4 bg-gray-700 dark:bg-gray-200 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors duration-300"
                    >
                      <FaExternalLinkAlt className="text-2xl mr-4 text-cyan" />
                      <div>
                        <p className="font-semibold text-soft-white dark:text-dark-charcoal">Live Demo</p>
                        <p className="text-sm text-gray-400 dark:text-gray-600">Try it out</p>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            </AnimatedBorder>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <AnimatedBorder>
                <div>
                  <h3 className="text-xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-700 dark:bg-gray-200 text-gray-300 dark:text-gray-700 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedBorder>
            )}

            {/* Award Badge */}
            {project.awardBadgeUrl && (
              <AnimatedBorder>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-4 text-soft-white dark:text-dark-charcoal">Award</h3>
                  <img
                    src={project.awardBadgeUrl}
                    alt="Award badge"
                    className="w-32 h-32 mx-auto object-contain"
                  />
                </div>
              </AnimatedBorder>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetail;