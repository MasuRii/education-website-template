import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Courses', path: '/courses' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center gap-6">
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) =>
            `text-sm font-medium transition-colors hover:text-primary ${
              isActive ? 'text-primary' : 'text-gray-600'
            }`
          }
        >
          {link.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
