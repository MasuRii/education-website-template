import { motion, useReducedMotion } from 'framer-motion';
import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Courses', path: '/courses' },
  { name: 'Categories', path: '/categories' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar: React.FC = React.memo(function Navbar() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav className="flex items-center gap-6">
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) =>
            `relative px-1 py-2 text-sm font-medium transition-colors hover:text-brand-primary ${
              isActive ? 'text-brand-primary' : 'text-text-secondary'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <motion.span
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className="inline-block"
                tabIndex={-1}
              >
                {link.name}
              </motion.span>
              {isActive && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 30 }
                  }
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
});

export default Navbar;
