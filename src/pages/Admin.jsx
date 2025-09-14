
import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

const Admin = () => {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    imageUrl: '',
    projectUrl: '',
  });

  const projectsCollectionRef = collection(db, 'projects');

  useEffect(() => {
    const getProjects = async () => {
      const data = await getDocs(projectsCollectionRef);
      setProjects(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    };
    getProjects();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    await addDoc(projectsCollectionRef, newProject);
    setNewProject({ title: '', description: '', imageUrl: '', projectUrl: '' });
  };

  const deleteProject = async (id) => {
    const projectDoc = doc(db, 'projects', id);
    await deleteDoc(projectDoc);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Create Project</h2>
        <form onSubmit={createProject} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title"
            value={newProject.title}
            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            className="p-2 border rounded"
          />
          <textarea
            placeholder="Description"
            value={newProject.description}
            onChange={(e) =>
              setNewProject({ ...newProject, description: e.target.value })
            }
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newProject.imageUrl}
            onChange={(e) =>
              setNewProject({ ...newProject, imageUrl: e.target.value })
            }
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Project URL"
            value={newProject.projectUrl}
            onChange={(e) =>
              setNewProject({ ...newProject, projectUrl: e.target.value })
            }
            className="p-2 border rounded"
          />
          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            Create
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Manage Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="border p-4 rounded">
              <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover mb-4" />
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p>{project.description}</p>
              <div className="flex justify-between mt-4">
                <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                  View Project
                </a>
                <button
                  onClick={() => deleteProject(project.id)}
                  className="bg-red-500 text-white p-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
