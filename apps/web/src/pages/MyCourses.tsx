import { AnimatePresence, motion, Variants } from 'framer-motion';
import { Award } from 'lucide-react';
import React, { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ScrollTrigger, SlideIn, StaggerContainer } from '../animations';
import { CourseCard, SearchBar } from '../components/Features';
import {
  Button,
  CourseCardSkeleton,
  CoursesIllustration,
  EmptyState,
  ErrorAlert,
  ErrorBoundary,
  GeneralIllustration,
  HoverCard,
  SearchIllustration,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/UI';
import { useCourses } from '../hooks/useCourses';
import { useProgressStore } from '../store/useProgressStore';
import { useUserStore } from '../store/useUserStore';
import { fadeIn } from '../theme/animations';

const MyCourses: React.FC = () => {
  const navigate = useNavigate();
  const {
    courses,
    loading: coursesLoading,
    error: coursesError,
    refetch: refetchCourses,
  } = useCourses();
  const { enrolledCourses, isAuthenticated, hasHydrated } = useUserStore();
  const { courseProgress } = useProgressStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
  }, []);

  const handleExploreClick = useCallback(() => {
    navigate('/courses');
  }, [navigate]);

  // Filter courses that the user is enrolled in
  const myCourses = useMemo(() => {
    return courses.filter((course) => enrolledCourses.includes(course.id));
  }, [courses, enrolledCourses]);

  // Apply search and tab filtering
  const filteredCourses = useMemo(() => {
    let result = myCourses;

    // Search filter
    if (searchQuery) {
      result = result.filter((course) =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Tab filter
    if (activeTab === 'in-progress') {
      result = result.filter((course) => {
        const progress = courseProgress[course.id] || 0;
        return progress > 0 && progress < 100;
      });
    } else if (activeTab === 'completed') {
      result = result.filter((course) => {
        const progress = courseProgress[course.id] || 0;
        return progress === 100;
      });
    }

    return result;
  }, [myCourses, searchQuery, activeTab, courseProgress]);

  if (!hasHydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse">
          <div className="flex justify-between items-center mb-8">
            <div className="space-y-2">
              <div className="h-8 w-48 bg-surface-tertiary rounded" />
              <div className="h-4 w-64 bg-surface-tertiary rounded" />
            </div>
            <div className="h-10 w-80 bg-surface-tertiary rounded-lg" />
          </div>
          <div className="h-10 w-96 bg-surface-tertiary rounded-lg mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-64 bg-surface-tertiary rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <ErrorBoundary>
        <AnimatePresence mode="wait">
          {!isAuthenticated ? (
            <motion.div
              key="unauthenticated"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center"
            >
              <EmptyState
                illustration={<GeneralIllustration />}
                title="Your Courses"
                description="Please log in to see your enrolled courses and track your progress."
                action={
                  <Button onClick={() => navigate('/login')} size="lg">
                    Log In Now
                  </Button>
                }
              />
            </motion.div>
          ) : coursesError ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ErrorAlert
                title="Failed to load your courses"
                message={coursesError.message}
                onRetry={refetchCourses}
              />
            </motion.div>
          ) : coursesLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="h-8 w-48 bg-surface-tertiary animate-pulse rounded mb-4" />
              <div className="h-4 w-64 bg-surface-tertiary animate-pulse rounded mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
                {Array.from({ length: 4 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StaggerContainer className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <SlideIn>
                  <h1 className="text-3xl font-bold text-text-primary">My Learning</h1>
                  <p className="text-text-secondary mt-1">
                    Track your progress and continue where you left off.
                  </p>
                </SlideIn>

                <SlideIn className="w-full md:w-80">
                  <SearchBar
                    value={searchQuery}
                    placeholder="Search my courses..."
                    onSearch={handleSearch}
                  />
                </SlideIn>
              </StaggerContainer>

              <Tabs
                defaultValue="all"
                value={activeTab}
                onValueChange={handleTabChange}
                className="w-full"
              >
                <TabsList className="mb-8">
                  <TabsTrigger value="all">
                    All Courses ({myCourses.length})
                  </TabsTrigger>
                  <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} forceMount>
                  <AnimatePresence mode="wait">
                    {filteredCourses.length > 0 ? (
                      <motion.div
                        key={`${activeTab}-${searchQuery}`}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={fadeIn as Variants}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                      >
                        {filteredCourses.map((course) => (
                          <CourseCard
                            key={course.id}
                            course={course}
                            progress={courseProgress[course.id] || 0}
                          />
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty-state"
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={fadeIn as Variants}
                      >
                        <EmptyState
                          illustration={
                            searchQuery ? (
                              <SearchIllustration />
                            ) : (
                              <CoursesIllustration />
                            )
                          }
                          title={
                            searchQuery ? 'No matching courses' : 'No courses found'
                          }
                          description={
                            searchQuery
                              ? `We couldn't find any courses matching "${searchQuery}" in this category.`
                              : activeTab === 'all'
                                ? "You haven't enrolled in any courses yet. Start exploring our catalog!"
                                : `You don't have any courses in the ${activeTab} category.`
                          }
                          action={
                            <Button
                              variant="outline"
                              onClick={handleExploreClick}
                            >
                              Explore Courses
                            </Button>
                          }
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </TabsContent>
              </Tabs>

              {/* Certificates Section */}
              {myCourses.some((c) => (courseProgress[c.id] || 0) === 100) && (
                <ScrollTrigger className="mt-20">
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    Your Certificates
                  </h2>
                  <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {myCourses
                      .filter((c) => (courseProgress[c.id] || 0) === 100)
                      .map((course) => (
                        <SlideIn key={`cert-${course.id}`}>
                          <HoverCard className="p-6 flex items-start gap-4 border-brand-primary/20 bg-brand-primary-subtle/30">
                            <div className="p-3 bg-brand-primary-subtle text-brand-primary rounded-xl">
                              <Award size={24} />
                            </div>
                            <div>
                              <h3 className="font-bold text-text-primary mb-1">
                                {course.title}
                              </h3>
                              <p className="text-sm text-text-secondary mb-4">
                                Completed on {new Date().toLocaleDateString()}
                              </p>
                              <Button
                                size="sm"
                                variant="outline"
                                className="bg-surface-primary"
                              >
                                Download PDF
                              </Button>
                            </div>
                          </HoverCard>
                        </SlideIn>
                      ))}
                  </StaggerContainer>
                </ScrollTrigger>
              )}

              {/* Recommended Section for empty state or footer */}
              {myCourses.length > 0 && (
                <ScrollTrigger className="mt-20">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">
                      Recommended for You
                    </h2>
                    <Button variant="ghost" onClick={() => navigate('/courses')}>
                      View All
                    </Button>
                  </div>
                  <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch opacity-80">
                    {courses
                      .filter((c) => !enrolledCourses.includes(c.id))
                      .slice(0, 4)
                      .map((course) => (
                        <SlideIn key={course.id}>
                          <CourseCard course={course} />
                        </SlideIn>
                      ))}
                  </StaggerContainer>
                </ScrollTrigger>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </ErrorBoundary>
    </div>
  );
};


export default MyCourses;
