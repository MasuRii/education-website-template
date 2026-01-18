import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { PageLoader } from './components/UI';
import { ToastProvider } from './context';
import { router } from './router';

const App: React.FC = () => {
  return (
    <ToastProvider>
      <Suspense fallback={<PageLoader />}>
        <RouterProvider router={router} />
      </Suspense>
    </ToastProvider>
  );
};

export default App;

