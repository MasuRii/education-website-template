import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';

import Header from './Header';

const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollRestoration />
      <Header />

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
