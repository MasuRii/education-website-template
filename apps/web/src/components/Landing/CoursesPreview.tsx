import { ArrowRight } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { ScrollTrigger } from '../../animations/ScrollTrigger';
import { StaggerContainer } from '../../animations/StaggerContainer';
import { useCourses } from '../../hooks/useCourses';
import CourseCard from '../Features/CourseCard';
import { Button, Skeleton } from '../UI';

const CoursesPreview: React.FC = () => {
  const { courses, loading, error } = useCourses();

  // Show only top 4 highest rated courses for the preview
  const featuredCourses = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  if (error) {
    return null; // Silently fail for landing page preview
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <ScrollTrigger animation="fade">
              <h2 className="text-base font-semibold text-primary-600 tracking-wide uppercase">Featured Courses</h2>
            </ScrollTrigger>
            <ScrollTrigger animation="fade" delay={0.1}>
              <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Expand your career opportunities with our courses
              </p>
            </ScrollTrigger>
            <ScrollTrigger animation="fade" delay={0.2}>
              <p className="mt-4 text-xl text-gray-500">
                Hand-picked courses from industry experts to help you master new skills and reach your goals.
              </p>
            </ScrollTrigger>
          </div>
          <ScrollTrigger animation="fade" delay={0.3}>
            <Link to="/courses">
              <Button variant="outline" className="group">
                View All Courses
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </ScrollTrigger>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex flex-col h-[400px]">
                  <Skeleton className="w-full aspect-video rounded-t-xl" />
                  <div className="p-4 space-y-3 flex-1 bg-white border border-t-0 rounded-b-xl">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="pt-4 flex justify-between items-center">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-6 w-1/4" />
                    </div>
                  </div>
                </div>
              ))
            : featuredCourses.map((course) => (
                <ScrollTrigger key={course.id} animation="slideUp">
                  <CourseCard course={course} />
                </ScrollTrigger>
              ))}
        </StaggerContainer>

        <ScrollTrigger animation="fade" delay={0.4} className="mt-16 text-center lg:hidden">
          <Link to="/courses">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Browse All Courses
            </Button>
          </Link>
        </ScrollTrigger>
      </div>
    </section>
  );
};

export default CoursesPreview;
