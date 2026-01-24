import { courses } from 'content';
import { CourseCard } from '@/components/course-card';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Courses',
  description: 'Explore our wide range of educational programs and courses.',
};

const COURSES_PER_PAGE = 6;

interface CoursesPageProps {
  searchParams: {
    page?: string;
  };
}

export default function CoursesPage({ searchParams }: CoursesPageProps) {
  const currentPage = Number(searchParams.page) || 1;
  const totalPages = Math.ceil(courses.length / COURSES_PER_PAGE);

  const paginatedCourses = courses.slice(
    (currentPage - 1) * COURSES_PER_PAGE,
    currentPage * COURSES_PER_PAGE
  );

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
      {paginatedCourses?.length ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={`/courses?page=${currentPage - 1}`}
                  className={cn(buttonVariants({ variant: 'outline' }))}
                >
                  Previous
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <Link
                    key={page}
                    href={`/courses?page=${page}`}
                    className={cn(
                      buttonVariants({
                        variant: page === currentPage ? 'default' : 'outline',
                      })
                    )}
                  >
                    {page}
                  </Link>
                )
              )}
              {currentPage < totalPages && (
                <Link
                  href={`/courses?page=${currentPage + 1}`}
                  className={cn(buttonVariants({ variant: 'outline' }))}
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      ) : (
        <p>No courses found.</p>
      )}
    </div>
  );
}
