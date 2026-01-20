import { MotionConfig } from 'framer-motion';
import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { DemoModalProvider,ThemeProvider } from './components/Layout';
import { HydrateFallback } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <DemoModalProvider>
          <ToastProvider>
            <Suspense fallback={<HydrateFallback />}>
              <RouterProvider router={router} />
            </Suspense>
          </ToastProvider>
        </DemoModalProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};



export default App;
