import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  GraduationCap,
  LayoutDashboard,
  TrendingUp,
} from 'lucide-react';
import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';

import {
  CountUp,
  ScrollTrigger,
  SlideIn,
  StaggerContainer,
} from '../animations';
import CourseCard from '../components/Features/CourseCard';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CourseCardSkeleton,
  CoursesIllustration,
  EmptyState,
  ErrorAlert,
  ErrorBoundary,
  GeneralIllustration,
  HoverCard,
  Progress,
} from '../components/UI';
import { useCourseStore, useProgressStore, useUserStore } from '../store';
import { Course } from '../types/course';
import { formatDuration } from '../utils';

/**
 * Student Dashboard page providing a high-level overview of the student's
 * learning progress, enrolled courses, and statistics.
 */
const Dashboard: React.FC = () => {
  const user = useUserStore((s) => s.user);
  const enrolledCourses = useUserStore((s) => s.enrolledCourses);
  const completedCourses = useUserStore((s) => s.completedCourses);
  const hasHydrated = useUserStore((s) => s.hasHydrated);

  const courses = useCourseStore((s) => s.courses) || [];
  const coursesLoading = useCourseStore((s) => s.isLoading);
  const coursesInitialized = useCourseStore((s) => s.initialized);
  const loadCourses = useCourseStore((s) => s.loadCourses);
  const coursesError = useCourseStore((s) => s.error);

  const courseProgress = useProgressStore((s) => s.courseProgress);
  const lastAccessedLesson = useProgressStore((s) => s.lastAccessedLesson);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (coursesInitialized && courses.length === 0) {
      loadCourses();
    } else if (!coursesInitialized && !coursesLoading) {
      loadCourses();
    }
  }, [courses.length, coursesInitialized, coursesLoading, loadCourses]);

  // Derived data
  const enrolledCoursesData = useMemo(() => {
    return (courses || []).filter((course: Course) =>
      (enrolledCourses || []).includes(course.id)
    );
  }, [courses, enrolledCourses]);

  const stats = useMemo(() => {
    try {
      const totalEnrolled = enrolledCourses?.length || 0;
      const totalCompleted = completedCourses?.length || 0;
      const inProgress = totalEnrolled - totalCompleted;

      const progressValues = Object.values(courseProgress || {}) as number[];
      const averageProgress =
        progressValues.length > 0
          ? Math.round(
              progressValues.reduce((sum: number, val: number) => sum + val, 0) /
                progressValues.length
            )
          : 0;

      return [
        {
          label: 'Enrolled Courses',
          value: totalEnrolled,
          icon: BookOpen,
          color: 'text-info-dark',
          bg: 'bg-info-light',
        },
        {
          label: 'In Progress',
          value: inProgress,
          icon: Clock,
          color: 'text-warning-dark',
          bg: 'bg-warning-light',
        },
        {
          label: 'Completed',
          value: totalCompleted,
          icon: CheckCircle,
          color: 'text-success-dark',
          bg: 'bg-success-light',
        },
        {
          label: 'Avg. Progress',
          value: `${averageProgress}%`,
          icon: TrendingUp,
          color: 'text-brand-secondary-dark',
          bg: 'bg-brand-secondary-subtle',
        },
      ];
    } catch (error) {
      console.error('Error calculating dashboard stats:', error);
      return [];
    }
  }, [enrolledCourses, completedCourses, courseProgress]);

  // Find the most recently accessed course
  const continueLearningCourse = useMemo(() => {
    try {
      // Sort by last accessed if we had timestamps, for now just pick one with progress < 100
      return enrolledCoursesData
        .filter((course: Course) => (courseProgress?.[course.id] || 0) < 100)
        .sort((a: Course, b: Course) => {
          const aHasLast = lastAccessedLesson?.[a.id] ? 1 : 0;
          const bHasLast = lastAccessedLesson?.[b.id] ? 1 : 0;
          return bHasLast - aHasLast;
        })[0];
    } catch (error) {
      console.error('Error calculating continue learning course:', error);
      return null;
    }
  }, [enrolledCoursesData, courseProgress, lastAccessedLesson]);

  if (!hasHydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-8">
          <div className="space-y-2">
            <div className="h-8 w-64 bg-surface-tertiary rounded" />
            <div className="h-4 w-96 bg-surface-tertiary rounded" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-32 bg-surface-tertiary rounded-xl" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="h-48 bg-surface-tertiary rounded-xl" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="h-64 bg-surface-tertiary rounded-xl" />
                <div className="h-64 bg-surface-tertiary rounded-xl" />
              </div>
            </div>
            <div className="h-96 bg-surface-tertiary rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <EmptyState
          illustration={<GeneralIllustration />}
          title="Please Log In"
          description="Access your student dashboard to track your progress and manage your courses."
          action={
            <Link to="/login">
              <Button size="lg">Log In</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <StaggerContainer className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <SlideIn inGroup>
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-brand-primary" />
            Dashboard
          </h1>
          <p className="text-text-secondary mt-1">
            Welcome back,{' '}
            <span className="font-semibold text-text-primary">{user.name}</span>!
            Ready to continue your learning journey?
          </p>
        </SlideIn>
        <SlideIn direction="left" inGroup className="flex gap-2">
          <Link to="/courses">
            <Button variant="outline" size="sm">
              Browse Courses
            </Button>
          </Link>
          <Link to="/my-courses">
            <Button size="sm">My Courses</Button>
          </Link>
        </SlideIn>
      </StaggerContainer>

      {/* Stats Grid */}
      <ErrorBoundary>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <SlideIn key={stat.label} inGroup>
              <HoverCard className="border-none shadow-sm ring-1 ring-border-primary">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-text-secondary">
                        {stat.label}
                      </p>
                      <div className="text-2xl font-bold text-text-primary mt-1">
                        {typeof stat.value === 'number' ? (
                          <CountUp to={stat.value} />
                        ) : (
                          <div className="flex items-baseline">
                            <CountUp to={parseInt(String(stat.value || '0'))} />
                            <span className="text-sm ml-0.5">
                              {String(stat.value || '').replace(/[0-9]/g, '')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={`${stat.bg} p-3 rounded-xl`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </HoverCard>
            </SlideIn>
          ))}
        </StaggerContainer>
      </ErrorBoundary>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Continue Learning */}
          {continueLearningCourse && (
            <ScrollTrigger animation="slideUp">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-text-primary">
                  Continue Learning
                </h2>
                <Link
                  to={`/courses/${continueLearningCourse.id}/learn`}
                  className="text-brand-primary hover:text-brand-primary-dark font-medium text-sm flex items-center gap-1"
                >
                  Resume <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <ErrorBoundary>
                <Card className="overflow-hidden border-none shadow-md ring-1 ring-border-primary bg-gradient-to-br from-surface-primary to-surface-secondary">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 aspect-video md:aspect-auto overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        src={continueLearningCourse.thumbnail}
                        alt={continueLearningCourse.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="capitalize">
                          {continueLearningCourse.level}
                        </Badge>
                        <span className="text-xs text-text-tertiary flex items-center gap-1">
                          <Clock className="w-3 h-3" />{' '}
                          {formatDuration(continueLearningCourse.duration)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-1">
                        {continueLearningCourse.title}
                      </h3>
                      <div className="mb-4">
                        <Progress
                          value={courseProgress[continueLearningCourse.id] || 0}
                          size="sm"
                          label="Progress"
                          showValue
                          variant="primary"
                        />
                      </div>
                      <Link to={`/courses/${continueLearningCourse.id}/learn`}>
                        <Button className="w-full sm:w-auto">
                          Continue to Next Lesson
                        </Button>
                      </Link>
                    </CardContent>
                  </div>
                </Card>
              </ErrorBoundary>
            </ScrollTrigger>
          )}

          {/* Recent Enrolled Courses */}
          <ScrollTrigger animation="slideUp" delay={0.1}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-text-primary">
                Recently Enrolled
              </h2>
              <Link
                to="/my-courses"
                className="text-brand-primary hover:text-brand-primary-dark font-medium text-sm"
              >
                See All
              </Link>
            </div>
            {coursesError ? (
              <ErrorAlert
                message={coursesError}
                onRetry={loadCourses}
                className="mb-6"
              />
            ) : coursesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: 2 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            ) : enrolledCoursesData.length > 0 ? (
              <ErrorBoundary>
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {enrolledCoursesData.slice(0, 4).map((course: Course) => (
                    <SlideIn key={course.id} inGroup>
                      <CourseCard course={course} />
                    </SlideIn>
                  ))}
                </StaggerContainer>
              </ErrorBoundary>
            ) : (
              <EmptyState
                illustration={<CoursesIllustration />}
                title="No courses enrolled"
                description="You haven't enrolled in any courses yet. Start exploring our catalog to find your next favorite course!"
                className="min-h-[300px] bg-surface-secondary/50 rounded-2xl border border-dashed border-border-primary"
                action={
                  <Link to="/courses">
                    <Button variant="outline" size="sm">
                      Start Browsing
                    </Button>
                  </Link>
                }
              />
            )}
          </ScrollTrigger>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <ScrollTrigger animation="slideRight">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-2">
                <Link to="/profile">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-auto py-3"
                  >
                    <div className="bg-brand-primary-subtle p-2 rounded-lg group-hover:bg-brand-primary/10">
                      <CheckCircle className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm">Account Settings</p>
                      <p className="text-xs text-text-tertiary">
                        Manage your profile
                      </p>
                    </div>
                  </Button>
                </Link>
                <Link to="/cart">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-auto py-3"
                  >
                    <div className="bg-info-light p-2 rounded-lg">
                      <BookOpen className="w-5 h-5 text-info-dark" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm">View Cart</p>
                      <p className="text-xs text-text-tertiary">
                        Finish your enrollments
                      </p>
                    </div>
                  </Button>
                </Link>
                <Link to="/help">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-auto py-3"
                  >
                    <div className="bg-warning-light p-2 rounded-lg">
                      <GraduationCap className="w-5 h-5 text-warning-dark" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm">Learning Help</p>
                      <p className="text-xs text-text-tertiary">
                        Get support and tips
                      </p>
                    </div>
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </ScrollTrigger>

          {/* Achievement/Badge Card Placeholder */}
          <ScrollTrigger animation="slideRight" delay={0.1}>
            <Card className="bg-brand-primary text-white border-none overflow-hidden relative">
              {!shouldReduceMotion && (
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-brand-primary-light rounded-full blur-2xl"
                />
              )}
              <CardContent className="p-6 relative z-10">
                <GraduationCap className="w-10 h-10 mb-3 text-white" />
                <h3 className="text-lg font-bold mb-1 text-white">
                  Weekly Goal
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  You&apos;ve completed 2/5 lessons this week. Keep it up!
                </p>
                <Progress
                  value={40}
                  variant="secondary"
                  className="bg-brand-primary-dark"
                />
              </CardContent>
            </Card>
          </ScrollTrigger>

          {/* Recently Viewed / Recommended placeholder */}
          <ScrollTrigger animation="slideRight" delay={0.2}>
            <ErrorBoundary>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recommended for You</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {courses.slice(10, 13).map((course: Course) => (
                    <Link
                      key={course.id}
                      to={`/courses/${course.id}`}
                      className="group block"
                    >
                      <div className="flex gap-3">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-16 h-12 object-cover rounded-md shadow-sm"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors line-clamp-1">
                            {course.title}
                          </h4>
                          <div className="flex items-center gap-1 mt-1">
                            <Badge
                              variant="outline"
                              className="text-[10px] px-1 py-0 h-4 border-border-primary text-text-tertiary"
                            >
                              {course.level}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
                <CardFooter className="pt-0">
                  <Link to="/courses" className="w-full">
                    <Button variant="outline" size="sm" className="w-full">
                      Explore More
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </ErrorBoundary>
          </ScrollTrigger>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
