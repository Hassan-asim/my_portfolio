
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-space-navy text-soft-white flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-5xl font-bold mb-4">Sufi Hassan Asim</h1>
        <p className="text-xl mt-4 mb-8">AI Engineer & Machine Learning Specialist</p>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          I am a passionate developer with a love for creating intelligent and beautiful web applications. I specialize in AI and Machine Learning, but I'm also experienced with a variety of web technologies. Explore my work and get in touch!
        </p>
        <div>
          <Link to="/projects" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 mr-4">
            View My Work
          </Link>
          <Link to="/contact" className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-full transition duration-300">
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
