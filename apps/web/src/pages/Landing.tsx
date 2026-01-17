import React from 'react';

import { Hero } from '../components/Landing';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* Other sections will be implemented in subsequent tasks */}
      <section className="py-20 px-4 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-4">Under Construction</h2>
        <p className="text-gray-600">The full landing page experience is coming soon.</p>
      </section>
    </div>
  );
};

export default Landing;

