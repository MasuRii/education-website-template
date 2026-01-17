import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';

const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollRestoration />
      {/* Header Placeholder */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">EduPlatform</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/" className="text-sm font-medium hover:text-primary">Home</a>
            <a href="/courses" className="text-sm font-medium hover:text-primary">Courses</a>
            <a href="/categories" className="text-sm font-medium hover:text-primary">Categories</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium hover:text-primary">Log in</button>
            <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90">
              Sign up
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer Placeholder */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-500">
              © 2026 EduPlatform Template. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="/about" className="text-sm text-gray-500 hover:text-primary">About</a>
              <a href="/contact" className="text-sm text-gray-500 hover:text-primary">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
