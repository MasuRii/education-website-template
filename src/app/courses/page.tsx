import { courses } from 'content';
import { CourseCard } from '@/components/course-card';

export const metadata = {
  title: 'Courses',
  description: 'Explore our wide range of educational programs and courses.',
};

export default function CoursesPage() {
  return (
    <div className="container py-8 md:py-12 lg:py-24">
      <div className="flex flex-col items-start gap-4 md:flex-row md:justify-between md:gap-8">
        <div className="flex-1 space-y-4">
          <h1 className="inline-block font-serif text-4xl leading-tight lg:text-5xl">
            Courses
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our wide range of educational programs and courses.
          </p>
        </div>
      </div>
      <hr className="my-8" />
      {courses?.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <p>No courses found.</p>
      )}
    </div>
  );
}
