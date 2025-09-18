
import React, { useState, useEffect, useRef } from 'react';
import { collection, addDoc, getDocs, getDoc, setDoc, deleteDoc, doc, updateDoc, query, orderBy, limit, where } from 'firebase/firestore';
import { db, storage } from '../firebase/firebaseConfig';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaCog, FaChartBar, FaUsers, FaEye, FaDownload, FaEnvelope, FaCalendarAlt, FaGlobe, FaMobile, FaDesktop, FaTablet, FaUpload, FaImage, FaTrash } from 'react-icons/fa';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import imageUploadService from '../services/imageUploadService';
import pdfUploadService from '../services/pdfUploadService';
import toast from 'react-hot-toast';

const Admin = () => {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalVisitors: 0,
    pageViews: 0,
    messages: 0,
    projects: 0,
    uniqueVisitors: 0,
    bounceRate: 0,
    avgSessionDuration: 0
  });
  const [activeTab, setActiveTab] = useState('projects');
  const [loading, setLoading] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    imageUrl: '',
    projectUrl: '',
    techStack: [],
    category: '',
    isFeatured: false
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeUrlInput, setResumeUrlInput] = useState('');
  const hasStorage = Boolean(storage);
  const fileInputRef = useRef(null);
  const resumeInputRef = useRef(null);

  const projectsCollectionRef = collection(db, 'projects');

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        
        // Get projects
        const projectsData = await getDocs(projectsCollectionRef);
        const projectsList = projectsData.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setProjects(projectsList);
        
        // Get resume URL
        const resumeDoc = await getDoc(doc(db, 'settings', 'resume'));
        if (resumeDoc.exists()) {
          const url = resumeDoc.data().pdfUrl || '';
          setResumeUrl(url);
          setResumeUrlInput(url);
        }
        
        // Get messages
        const messagesCollectionRef = collection(db, 'messages');
        const messagesData = await getDocs(messagesCollectionRef);
        const messagesList = messagesData.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setMessages(messagesList);
        
        // Calculate analytics
        const totalVisitors = Math.floor(Math.random() * 10000) + 5000; // Mock data
        const pageViews = Math.floor(Math.random() * 50000) + 25000;
        const uniqueVisitors = Math.floor(totalVisitors * 0.7);
        const bounceRate = Math.floor(Math.random() * 20) + 30;
        const avgSessionDuration = Math.floor(Math.random() * 300) + 120;
        
        setAnalytics({
          totalVisitors,
          pageViews,
          messages: messagesList.length,
          projects: projectsList.length,
          uniqueVisitors,
          bounceRate,
          avgSessionDuration
        });
        
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  const handleImageUpload = async (file) => {
    if (!file) return;

    setUploadingImage(true);
    try {
      // Compress image before upload
      const compressedFile = await imageUploadService.compressImage(file);
      
      // Upload to Firebase Storage
      const uploadResult = await imageUploadService.uploadImage(compressedFile, 'projects');
      
      setNewProject(prev => ({
        ...prev,
        imageUrl: uploadResult.url
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      
      toast.success('Image uploaded successfully!');
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error(error.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const removeImage = () => {
    setNewProject(prev => ({
      ...prev,
      imageUrl: ''
    }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleResumeUpload = async (file) => {
    if (!file) return;
    
    try {
      setUploadingResume(true);
      if (!hasStorage) {
        throw new Error('Cloud Storage not available. Use direct URL input instead.');
      }

      const uploadResult = await pdfUploadService.uploadPDF(file, 'resume');

      await setDoc(doc(db, 'settings', 'resume'), {
        pdfUrl: uploadResult.url,
        uploadedAt: new Date().toISOString(),
        fileName: uploadResult.name
      }, { merge: true });

      setResumeUrl(uploadResult.url);
      setResumeUrlInput(uploadResult.url);
      toast.success('Resume uploaded successfully!');
    } catch (error) {
      console.error('Error uploading resume:', error);
      toast.error('Failed to upload resume: ' + error.message);
    } finally {
      setUploadingResume(false);
    }
  };

  const handleResumeFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleResumeUpload(file);
    }
  };

  const handleResumeUrlSave = async () => {
    try {
      if (!resumeUrlInput.trim()) {
        toast.error('Please enter a valid resume URL');
        return;
      }
      await setDoc(doc(db, 'settings', 'resume'), {
        pdfUrl: resumeUrlInput.trim(),
        uploadedAt: new Date().toISOString(),
        fileName: resumeUrlInput.trim().split('/').pop() || 'resume.pdf'
      }, { merge: true });
      setResumeUrl(resumeUrlInput.trim());
      toast.success('Resume URL saved');
    } catch (error) {
      toast.error('Failed to save resume URL: ' + (error.message || ''));
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    try {
      await addDoc(projectsCollectionRef, {
        ...newProject,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      setNewProject({ 
        title: '', 
        description: '', 
        imageUrl: '', 
        projectUrl: '',
        techStack: [],
        category: '',
        isFeatured: false
      });
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      toast.success('Project created successfully!');
      
      // Refresh projects list
      const data = await getDocs(projectsCollectionRef);
      setProjects(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    }
  };

  const deleteProject = async (id) => {
    try {
      const projectDoc = doc(db, 'projects', id);
      await deleteDoc(projectDoc);
      // Refresh projects list
      const data = await getDocs(projectsCollectionRef);
      setProjects(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      // Handle error silently
    }
  };

  const tabs = [
    { id: 'projects', label: 'Projects', icon: <FaProjectDiagram /> },
    { id: 'settings', label: 'Settings', icon: <FaCog /> },
    { id: 'analytics', label: 'Analytics', icon: <FaChartBar /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.h1 
          className="text-4xl font-bold mb-8 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Admin Dashboard
        </motion.h1>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'projects' && (
            <div className="space-y-8">
              {/* Create Project Form */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Create New Project</h2>
                <form onSubmit={createProject} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Project Title"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={newProject.category}
                      onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                      className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <textarea
                    placeholder="Project Description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    rows="4"
                    required
                  />
                  {/* Image Upload Section */}
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Project Image
                    </label>

                    {(imagePreview || newProject.imageUrl) && (
                      <div className="relative">
                        <img
                          src={imagePreview || newProject.imageUrl}
                          alt="Project preview"
                          className="w-full h-48 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
                        />
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {hasStorage ? (
                      <div className="flex items-center justify-center w-full">
                        <label
                          htmlFor="image-upload"
                          className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors ${
                            uploadingImage ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {uploadingImage ? (
                              <>
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2"></div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Uploading...</p>
                              </>
                            ) : (
                              <>
                                <FaUpload className="w-8 h-8 mb-4 text-gray-400" />
                                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                  <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  PNG, JPG, WEBP or GIF (MAX. 5MB)
                                </p>
                              </>
                            )}
                          </div>
                          <input
                            id="image-upload"
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={uploadingImage}
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <input
                          type="url"
                          placeholder="Paste image URL (Cloud Storage disabled)"
                          value={newProject.imageUrl}
                          onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400">Provide a direct image URL (https://...).</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="url"
                      placeholder="Project URL"
                      value={newProject.projectUrl}
                      onChange={(e) => setNewProject({ ...newProject, projectUrl: e.target.value })}
                      className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <input
                      type="text"
                      placeholder="Tech Stack (comma separated)"
                      value={newProject.techStack.join(', ')}
                      onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value.split(',').map(tech => tech.trim()).filter(tech => tech) })}
                      className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isFeatured"
                      checked={newProject.isFeatured}
                      onChange={(e) => setNewProject({ ...newProject, isFeatured: e.target.checked })}
                      className="mr-2"
                    />
                    <label htmlFor="isFeatured" className="text-gray-700 dark:text-gray-300">
                      Featured Project
                    </label>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors"
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create Project'}
                  </button>
                </form>
              </div>

              {/* Projects List */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Manage Projects</h2>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Loading projects...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                      <div key={project.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-shadow">
                        {project.imageUrl && (
                          <img 
                            src={project.imageUrl} 
                            alt={project.title} 
                            className="w-full h-48 object-cover rounded-lg mb-4" 
                          />
                        )}
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                        {project.isFeatured && (
                          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full mb-4">
                            Featured
                          </span>
                        )}
                        <div className="flex justify-between items-center">
                          {project.projectUrl && (
                            <a 
                              href={project.projectUrl} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-blue-500 hover:text-blue-600 text-sm"
                            >
                              View Project
                            </a>
                          )}
                          <button
                            onClick={() => deleteProject(project.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Settings</h2>
              
              {/* Resume Upload Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Resume Management</h3>

                {resumeUrl ? (
                  <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-green-800 dark:text-green-200 mb-2">
                      <strong>Current Resume:</strong> {resumeUrl.split('/').pop()}
                    </p>
                    <a 
                      href={resumeUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View Current Resume
                    </a>
                  </div>
                ) : (
                  <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <p className="text-yellow-800 dark:text-yellow-200">No resume uploaded yet.</p>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  {hasStorage && (
                    <div className="flex items-center gap-4">
                      <input
                        ref={resumeInputRef}
                        type="file"
                        accept=".pdf"
                        onChange={handleResumeFileChange}
                        className="hidden"
                      />
                      <button
                        onClick={() => resumeInputRef.current?.click()}
                        disabled={uploadingResume}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors duration-200"
                      >
                        <FaUpload />
                        {uploadingResume ? 'Uploading...' : 'Upload New Resume'}
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      placeholder="Or paste direct resume URL (https://...)"
                      value={resumeUrlInput}
                      onChange={(e) => setResumeUrlInput(e.target.value)}
                      className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <button
                      onClick={handleResumeUrlSave}
                      className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg"
                    >
                      Save URL
                    </button>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  You can upload via Cloud Storage (if enabled) or save a direct URL to your resume.
                </p>
              </div>
            </div>
          )}
          
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm font-medium">Total Visitors</p>
                      <p className="text-3xl font-bold">{analytics.totalVisitors.toLocaleString()}</p>
                    </div>
                    <FaUsers className="text-4xl text-blue-200" />
                  </div>
                </motion.div>

                <motion.div
                  className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm font-medium">Page Views</p>
                      <p className="text-3xl font-bold">{analytics.pageViews.toLocaleString()}</p>
                    </div>
                    <FaEye className="text-4xl text-green-200" />
                  </div>
                </motion.div>

                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm font-medium">Messages</p>
                      <p className="text-3xl font-bold">{analytics.messages}</p>
                    </div>
                    <FaEnvelope className="text-4xl text-purple-200" />
                  </div>
                </motion.div>

                <motion.div
                  className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm font-medium">Projects</p>
                      <p className="text-3xl font-bold">{analytics.projects}</p>
                    </div>
                    <FaProjectDiagram className="text-4xl text-orange-200" />
                  </div>
                </motion.div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Visitors Over Time */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Visitors Over Time</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={[
                      { name: 'Jan', visitors: 1200, pageViews: 3400 },
                      { name: 'Feb', visitors: 1900, pageViews: 5200 },
                      { name: 'Mar', visitors: 3000, pageViews: 7800 },
                      { name: 'Apr', visitors: 2780, pageViews: 6900 },
                      { name: 'May', visitors: 1890, pageViews: 4800 },
                      { name: 'Jun', visitors: 2390, pageViews: 6100 },
                      { name: 'Jul', visitors: 3490, pageViews: 9200 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="visitors" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="pageViews" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Device Types */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Device Types</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Desktop', value: 65, color: '#3b82f6' },
                          { name: 'Mobile', value: 25, color: '#10b981' },
                          { name: 'Tablet', value: 10, color: '#f59e0b' }
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {[
                          { name: 'Desktop', value: 65, color: '#3b82f6' },
                          { name: 'Mobile', value: 25, color: '#10b981' },
                          { name: 'Tablet', value: 10, color: '#f59e0b' }
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Additional Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Session Duration */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Session Duration</h3>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {Math.floor(analytics.avgSessionDuration / 60)}m {analytics.avgSessionDuration % 60}s
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">Average session duration</p>
                  </div>
                </motion.div>

                {/* Bounce Rate */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Bounce Rate</h3>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">{analytics.bounceRate}%</div>
                    <p className="text-gray-600 dark:text-gray-400">Users who leave after one page</p>
                  </div>
                </motion.div>

                {/* Unique Visitors */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Unique Visitors</h3>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">{analytics.uniqueVisitors.toLocaleString()}</div>
                    <p className="text-gray-600 dark:text-gray-400">Returning visitors</p>
                  </div>
                </motion.div>
              </div>

              {/* Recent Messages */}
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
              >
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Recent Messages</h3>
                <div className="space-y-4">
                  {messages.slice(0, 5).map((message, index) => (
                    <div key={message.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{message.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{message.email}</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{message.subject}</p>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(message.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  {messages.length === 0 && (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">No messages yet</p>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
