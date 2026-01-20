/* eslint-disable react/prop-types */
import { AnimatePresence, motion } from 'framer-motion';
import {
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Twitter,
  X,
} from 'lucide-react';
import React, { useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import { cn } from '../../utils/cn';
import { SearchBar } from '../Features';
import { ExternalLink, ThemeToggle } from '../UI';

const navLinks = [
  { name: 'Courses', path: '/courses' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { name: 'Linkedin', icon: Linkedin, href: 'https://linkedin.com' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = React.memo(
  function Sidebar({ isOpen, onClose }) {
    const navigate = useNavigate();

    const handleSearch = useCallback((query: string) => {
      onClose();
      navigate(`/courses?search=${encodeURIComponent(query)}`);
    }, [navigate, onClose]);

    return (
      <>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={onClose}
            />
          )}
        </AnimatePresence>
        <motion.aside
          key="sidebar-content"
          initial={false}
          animate={{ x: isOpen ? 0 : '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          aria-hidden={!isOpen}
          className={cn(
            'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-surface-primary shadow-xl lg:hidden',
            !isOpen && 'pointer-events-none'
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-border-primary px-6">
              <NavLink
                to="/"
                className="flex items-center gap-2"
                onClick={onClose}
              >
                <GraduationCap className="h-8 w-8 text-brand-primary" />
                <span className="text-xl font-bold text-brand-primary">
                  EduPlatform
                </span>
              </NavLink>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  onClick={onClose}
                  className="p-2 text-text-secondary hover:text-brand-primary transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Mobile Search */}
              <div className="px-6 py-4 md:hidden">
                <SearchBar
                  className="w-full"
                  onSearch={handleSearch}
                />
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
                          ? 'bg-brand-primary/10 text-brand-primary'
                          : 'text-text-secondary hover:bg-surface-secondary hover:text-brand-primary'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="border-t border-border-primary p-6 space-y-6">
              <div className="space-y-3">
                <NavLink
                  to="/login"
                  onClick={onClose}
                  className="block w-full rounded-md border border-border-primary py-2 text-center text-sm font-medium text-text-secondary hover:bg-surface-secondary transition-colors"
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={onClose}
                  className="block w-full rounded-md bg-brand-primary py-2 text-center text-sm font-medium text-text-inverse hover:bg-brand-primary/90 transition-colors shadow-sm"
                >
                  Sign up
                </NavLink>
              </div>

              <div className="flex justify-center gap-6">
                {socialLinks.map((social) => (
                  <ExternalLink
                    key={social.name}
                    href={social.href}
                    className="text-text-tertiary hover:text-brand-primary transition-colors"
                  >
                    <social.icon className="h-5 w-5" />
                  </ExternalLink>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
    );
  }
);

export default Sidebar;
