/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { GraduationCap, Menu, ShoppingCart, User } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useCartStore, useUserStore } from '../../store';
import { cn } from '../../utils/cn';
import { SearchBar } from '../Features';
import { Button, ThemeToggle } from '../UI';
import Navbar from './Navbar';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = React.memo(
  function Header({ onMenuClick }) {
    const navigate = useNavigate();
    const cartCount = useCartStore((state) => state.items.length);
    const user = useUserStore((state) => state.user);
    const isAuthenticated = useUserStore((state) => state.isAuthenticated);
    const logout = useUserStore((state) => state.logout);

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          isScrolled
            ? 'bg-surface-primary/80 backdrop-blur-md shadow-md py-2'
            : 'bg-surface-primary border-b border-border-primary py-4'
        )}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo and Main Nav */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 15 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <GraduationCap className="h-8 w-8 text-brand-primary transition-colors group-hover:text-brand-primary-dark" />
              </motion.div>
              <span className="hidden text-xl font-bold text-brand-primary sm:block group-hover:text-brand-primary-dark transition-colors">
                EduPlatform
              </span>
            </Link>

            <div className="hidden lg:block">
              <Navbar />
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-1 items-center justify-center px-4 md:justify-end">
              <SearchBar
                className="max-w-sm hidden md:flex"
                onSearch={(query) => {
                  navigate(`/courses?search=${encodeURIComponent(query)}`);
                }}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/cart')}
                className="relative text-text-secondary hover:text-brand-primary"
                data-testid="cart-link"
              >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={cartCount}
                  className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </Button>

            <div className="hidden sm:flex items-center gap-2">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span>{user?.name}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-md px-4 py-2 text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-md bg-brand-primary px-4 py-2 text-sm font-medium text-text-inverse hover:bg-brand-primary/90 transition-colors shadow-sm"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="text-text-secondary hover:text-brand-primary lg:hidden"
              aria-label="Open menu"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <Menu className="h-6 w-6" />
              </motion.div>
            </Button>
          </div>
        </div>
      </header>
    );
  }
);

export default Header;
