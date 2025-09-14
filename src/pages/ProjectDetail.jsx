
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      const docRef = doc(db, 'projects', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProject(docSnap.data());
      }
    };
    fetchProject();
  }, [id]);

  if (!project) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        <img src={project.imageUrl} alt={project.title} className="w-full h-96 object-cover mb-8 rounded-lg shadow-lg" />
        <p className="text-lg text-gray-300 mb-8">{project.description}</p>
        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 text-lg hover:underline">
          Go to Project
        </a>
      </div>
    </div>
  );
};

export default ProjectDetail;
