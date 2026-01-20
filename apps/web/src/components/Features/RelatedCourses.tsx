import React, { useEffect, useState } from 'react';

import { fetchCourses } from '../../services/courseService';
import { Course } from '../../types';
import { Skeleton } from '../UI';
import CourseCard from './CourseCard';

interface RelatedCoursesProps {
  currentCourseId: string;
  categoryId: string;
}

const RelatedCourses: React.FC<RelatedCoursesProps> = ({
  currentCourseId,
  categoryId,
}) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const getRelatedCourses = async () => {
      try {
        const allCourses = await fetchCourses();
        if (isMounted) {
          const related = allCourses
            .filter(
              (c) => c.categoryId === categoryId && c.id !== currentCourseId
            )
            .slice(0, 4);
          setCourses(related);
        }
      } catch (error) {
        if (isMounted) {
          console.error('Failed to fetch related courses:', error);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getRelatedCourses();

    return () => {
      isMounted = false;
    };
  }, [currentCourseId, categoryId]);

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-text-primary">Related Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (courses.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">Related Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default RelatedCourses;
