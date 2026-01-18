import { MotionConfig } from 'framer-motion';
import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { PageLoader } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Suspense fallback={<PageLoader />}>
          <RouterProvider router={router} />
        </Suspense>
      </ToastProvider>
    </MotionConfig>
  );
};


export default App;

