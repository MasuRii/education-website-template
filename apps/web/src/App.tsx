import { MotionConfig } from 'framer-motion';
import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { HydrateFallback } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Suspense fallback={<HydrateFallback />}>
          <RouterProvider router={router} />
        </Suspense>
      </ToastProvider>
    </MotionConfig>
  );
};

export default App;
