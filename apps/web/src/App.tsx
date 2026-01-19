import { MotionConfig } from 'framer-motion';
import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { ThemeProvider } from './components/Layout';
import { HydrateFallback } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <Suspense fallback={<HydrateFallback />}>
            <RouterProvider router={router} />
          </Suspense>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};


export default App;
