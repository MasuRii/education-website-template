import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { router } from './router';

const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center font-bold">Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;

