import React from 'react';

import Spinner from './Spinner';

const PageLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="xl" />
        <p className="text-lg font-medium text-gray-600 animate-pulse">
          Loading amazing courses...
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
