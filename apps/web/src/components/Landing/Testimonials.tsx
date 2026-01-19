import React from 'react';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { StaggerContainer } from '../../animations/StaggerContainer';
import { useFetch } from '../../hooks/useFetch';
import { fetchTestimonials } from '../../services/dataService';
import TestimonialCard from '../Features/TestimonialCard';
import { Skeleton } from '../UI';

const Testimonials: React.FC = () => {
  const { data: testimonials, loading, error } = useFetch(fetchTestimonials);

  if (error) {
    return null;
  }

  // Show only 3 testimonials on landing page
  const displayTestimonials = testimonials?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-surface-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollTrigger animation="fade">
            <h2 className="text-base font-semibold text-brand-primary tracking-wide uppercase">
              Testimonials
            </h2>
          </ScrollTrigger>
          <ScrollTrigger animation="fade" delay={0.1}>
            <p className="mt-2 text-3xl font-extrabold text-text-primary sm:text-4xl">
              Trusted by thousands of students
            </p>
          </ScrollTrigger>
          <ScrollTrigger animation="fade" delay={0.2}>
            <p className="mt-4 max-w-2xl text-xl text-text-tertiary mx-auto">
              See what our community has to say about their learning experience
              and career growth.
            </p>
          </ScrollTrigger>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-64">
                  <Skeleton className="w-full h-full rounded-xl" />
                </div>
              ))
            : displayTestimonials.map((testimonial) => (
                <ScrollTrigger key={testimonial.id} animation="slideUp">
                  <TestimonialCard testimonial={testimonial} />
                </ScrollTrigger>
              ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Testimonials;
