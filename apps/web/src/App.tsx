import { MotionConfig } from 'framer-motion';
import React, { Suspense, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';

import { HydrateFallback } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';
import { useThemeStore } from './store';

const App: React.FC = () => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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
