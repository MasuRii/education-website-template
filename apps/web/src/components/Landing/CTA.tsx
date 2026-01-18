import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import Button from '../UI/Button';

const CTA: React.FC = () => {
  return (
    <section className="bg-primary-600 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary-500 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-primary-700 rounded-full blur-3xl opacity-30" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <ScrollTrigger animation="scale">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
            Ready to Start Your Learning Journey?
          </h2>
        </ScrollTrigger>
        <ScrollTrigger animation="fade" delay={0.1}>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join thousands of students and start learning today. Get access to expert-led courses 
            and take your skills to the next level with our flexible learning platform.
          </p>
        </ScrollTrigger>
        <ScrollTrigger animation="slideUp" delay={0.2}>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register">
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto font-bold px-10"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Get Started Now
              </Button>
            </Link>
            <Link to="/courses">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary-600 font-bold px-10 transition-all duration-300"
              >
                Browse Courses
              </Button>
            </Link>
          </div>
        </ScrollTrigger>
      </div>
    </section>
  );
};

export default CTA;
