import React from 'react';

import { Button } from '../components/UI';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section Placeholder */}
      <section className="bg-primary-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6">Learn Without Limits</h1>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Build skills with courses, certificates, and degrees online from world-class universities and companies.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="secondary" size="lg">Explore Courses</Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">Join for Free</Button>
          </div>
        </div>
      </section>

      {/* Other sections will be implemented in subsequent tasks */}
      <section className="py-20 px-4 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-4">Under Construction</h2>
        <p className="text-gray-600">The full landing page experience is coming soon.</p>
      </section>
    </div>
  );
};

export default Landing;

