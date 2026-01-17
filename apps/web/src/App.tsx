import React, { Suspense } from 'react';
import { RouterProvider } from 'react-router-dom';

import { PageLoader } from './components/UI';
import { router } from './router';

const App: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;

