import { AnimatePresence, motion } from 'framer-motion';
import {
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Twitter,
  X,
} from 'lucide-react';
import React from 'react';
import { NavLink } from 'react-router-dom';

import { SearchBar } from '../Features';

const navLinks = [
  { name: 'Courses', path: '/courses' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Instagram, href: '#' },
  { icon: Linkedin, href: '#' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl lg:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b px-6">
              <NavLink
                to="/"
                className="flex items-center gap-2"
                onClick={onClose}
              >
                <GraduationCap className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-primary">
                  EduPlatform
                </span>
              </NavLink>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-primary transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Mobile Search */}
              <div className="px-6 py-4 md:hidden">
                <SearchBar className="w-full" />
              </div>

              <nav className="mt-2 space-y-1 px-4">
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
            </div>

            <div className="border-t p-6 space-y-6">
              <div className="space-y-3">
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

              <div className="flex justify-center gap-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
