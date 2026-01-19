import React from 'react';

import {
  CoursesPreview,
  CTA,
  Features,
  Hero,
  Stats,
  Testimonials,
  TrustedBy,
} from '../components/Landing';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <TrustedBy />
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
