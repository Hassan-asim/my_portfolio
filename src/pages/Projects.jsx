
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const getProjects = async () => {
      const projectsCollectionRef = collection(db, 'projects');
      const data = await getDocs(projectsCollectionRef);
      setProjects(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    getProjects();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link to={`/project/${project.id}`} key={project.id}>
            <div className="border p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover mb-4 rounded-md" />
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <span className="text-blue-500 hover:underline">
                View Details
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Projects;
