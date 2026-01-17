import { GraduationCap, X } from 'lucide-react';
import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Courses', path: '/courses' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 transition-opacity lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b">
          <NavLink to="/" className="flex items-center gap-2" onClick={onClose}>
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-primary">EduPlatform</span>
          </NavLink>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-primary transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="mt-6 px-4 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center rounded-md px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full border-t p-6 space-y-3">
          <NavLink
            to="/login"
            onClick={onClose}
            className="block w-full rounded-md border border-gray-200 py-2 text-center text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Log in
          </NavLink>
          <NavLink
            to="/register"
            onClick={onClose}
            className="block w-full rounded-md bg-primary py-2 text-center text-sm font-medium text-white hover:bg-primary/90 transition-colors shadow-sm"
          >
            Sign up
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
