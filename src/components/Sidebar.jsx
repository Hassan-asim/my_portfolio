import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-midnight-gray text-soft-white p-4">
      <h2 className="text-2xl font-bold mb-8">Sufi Hassan Asim</h2>
      <nav>
        <ul>
          <li><NavLink to="/" className="block py-2">Home</NavLink></li>
          <li><NavLink to="/projects" className="block py-2">Projects</NavLink></li>
          <li><NavLink to="/about" className="block py-2">About</NavLink></li>
          <li><NavLink to="/contact" className="block py-2">Contact</NavLink></li>
          <li><NavLink to="/admin" className="block py-2">Admin</NavLink></li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
