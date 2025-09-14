
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaProjectDiagram, FaUser, FaEnvelope, FaLock, FaFlask, FaFileAlt } from 'react-icons/fa';

const Sidebar = () => {
  const NavItem = ({ to, icon, label }) => (
    <li>
      <NavLink 
        to={to} 
        className={({ isActive }) => 
          `flex items-center p-3 my-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
        }
      >
        {icon}
        <span className="ml-4 font-semibold">{label}</span>
      </NavLink>
    </li>
  );

  return (
    <div className="w-64 min-h-screen bg-midnight-gray text-soft-white p-4 flex flex-col">
      <div className="text-center my-4">
        <h2 className="text-2xl font-bold tracking-wider">Sufi Hassan Asim</h2>
        <p className="text-sm text-gray-400">AI Engineer</p>
      </div>
      <nav className="flex-grow">
        <ul>
          <NavItem to="/" icon={<FaHome />} label="Home" />
          <NavItem to="/resume" icon={<FaFileAlt />} label="Resume" />
          <NavItem to="/projects" icon={<FaProjectDiagram />} label="Projects" />
          <NavItem to="/about" icon={<FaUser />} label="About" />
          <NavItem to="/contact" icon={<FaEnvelope />} label="Contact" />
          <NavItem to="/lab" icon={<FaFlask />} label="The Lab" />
        </ul>
      </nav>
      <div className="mt-auto">
         <ul>
            <NavItem to="/admin" icon={<FaLock />} label="Admin Panel" />
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
