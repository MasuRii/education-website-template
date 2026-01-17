import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';

import Footer from './Footer';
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

      <Footer />
    </div>
  );
};

export default MainLayout;
