import React from 'react';

import { CoursesPreview, CTA, Features, Hero, Stats, Testimonials } from '../components/Landing';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Stats />
      <Features />
      <CoursesPreview />
      <Testimonials />
      <CTA />

      {/* Other sections will be implemented in subsequent tasks */}
    </div>
  );
};

export default Landing;

