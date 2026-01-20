import { AnimatePresence } from 'framer-motion';
import React, { Suspense, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';

import { ErrorBoundary, PageLoader } from '../UI';
import Footer from './Footer';
import Header from './Header';
import PageTransition from './PageTransition';
import Sidebar from './Sidebar';
import TopLoadingBar from './TopLoadingBar';

const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-surface-primary text-text-primary">
      <ScrollRestoration />
      <TopLoadingBar />
      <Header onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content */}
      <main className="relative flex-1">
        <AnimatePresence mode="wait">
          {/* Stable unique key ensures clean transitions between routes */}
          <PageTransition key={location.pathname}>
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </ErrorBoundary>
          </PageTransition>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
