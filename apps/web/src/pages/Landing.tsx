import React from 'react';

import { CoursesPreview, Features, Hero, Testimonials } from '../components/Landing';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Features />
      <CoursesPreview />
      <Testimonials />

      {/* Other sections will be implemented in subsequent tasks */}
    </div>
  );
};

export default Landing;

