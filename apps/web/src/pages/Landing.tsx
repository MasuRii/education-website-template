import React from 'react';

import { Features, Hero } from '../components/Landing';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Features />

      {/* Other sections will be implemented in subsequent tasks */}
    </div>
  );
};

export default Landing;

