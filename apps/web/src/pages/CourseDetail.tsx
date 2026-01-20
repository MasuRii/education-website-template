import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Clock,
  Globe,
  Languages,
  Layout,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { ScrollTrigger, slideUp, StaggerContainer } from '../animations';
import {
  CurriculumList,
  InstructorCard,
  RelatedCourses,
  ReviewList,
  VideoPlayer,
} from '../components/Features';
import {
  Badge,
  Button,
  Card,
  CourseDetailSkeleton,
  EmptyState,
  ErrorAlert,
  ErrorBoundary,
  ExternalLink,
  GeneralIllustration,
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  Skeleton,
} from '../components/UI';
import { useToast } from '../context/ToastContext';
import { useCourse } from '../hooks/useCourse';
import { useLessons } from '../hooks/useLessons';
import { fetchReviewsByCourse } from '../services/reviewService';
import { fetchInstructorById } from '../services/userService';
import { useCartStore, useDemoModalStore, useUserStore } from '../store';
import { Instructor, Lesson, Review } from '../types';
import { formatDuration, formatRating } from '../utils/formatters';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    course,
    loading: courseLoading,
    error: courseError,
    refetch: refetchCourse,
  } = useCourse(id);
  const { lessons } = useLessons(id);

  const previewLesson = lessons[0];

  const [instructor, setInstructor] = useState<Instructor | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [instructorLoading, setInstructorLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);

  const { addToCart, isInCart } = useCartStore();
  const { enrolledCourses, enrollInCourse, isAuthenticated } = useUserStore();
  const { openModal } = useDemoModalStore();

  const isEnrolled = enrolledCourses.includes(id || '');
  const inCart = isInCart(id || '');

  useEffect(() => {
    let isMounted = true;

    if (course?.instructorId) {
      const getInstructor = async () => {
        try {
          const data = await fetchInstructorById(course.instructorId);
          if (isMounted) {
            setInstructor(data);
          }
        } catch (err) {
          if (isMounted) {
            console.error('Failed to fetch instructor:', err);
          }
        } finally {
          if (isMounted) {
            setInstructorLoading(false);
          }
        }
      };
      getInstructor();
    }

    if (id) {
      const getReviews = async () => {
        try {
          const data = await fetchReviewsByCourse(id);
          if (isMounted) {
            setReviews(data);
          }
        } catch (err) {
          if (isMounted) {
            console.error('Failed to fetch reviews:', err);
          }
        }
      };
      getReviews();
    }

    return () => {
      isMounted = false;
    };
  }, [course?.instructorId, id]);

  const handleEnroll = useCallback(() => {
    if (!id) return;
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    enrollInCourse(id);
    addToast('Successfully enrolled in course!', 'success');
    navigate(`/courses/${id}/learn`);
  }, [id, isAuthenticated, enrollInCourse, addToast, navigate]);

  const handleCartAction = useCallback(() => {
    if (!course) return;
    if (inCart) {
      navigate('/cart');
    } else {
      addToCart(course);
      addToast('Course added to cart!', 'success');
    }
  }, [course, inCart, addToCart, addToast, navigate]);

  const handleLessonClick = useCallback((lesson: Lesson) => {
    if (isEnrolled && id) {
      navigate(
        `/courses/${id}/learn?lesson=${lesson.id}`
      );
    }
  }, [id, isEnrolled, navigate]);

  if (courseLoading) {
    return <CourseDetailSkeleton />;
  }

  if (courseError) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24">
        <ErrorAlert
          title="Failed to load course details"
          message={courseError.message}
          onRetry={refetchCourse}
        />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24">
        <EmptyState
          illustration={<GeneralIllustration />}
          title="Course not found"
          description="The course you are looking for does not exist or has been removed."
          action={
            <Link to="/courses">
              <Button variant="primary" size="lg">
                Back to Courses
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="bg-surface-primary">
        {/* Hero Section */}
        <div className="relative bg-neutral-900 text-text-inverse py-12 lg:py-16 overflow-hidden">
          {/* Background Gradients and Mesh Pattern */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-900 to-brand-primary/30 opacity-90" />
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[30rem] h-[30rem] bg-brand-primary rounded-full blur-[120px] opacity-20 animate-pulse" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[25rem] h-[25rem] bg-brand-secondary rounded-full blur-[100px] opacity-10" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-6">
                <ScrollTrigger
                  animation="fade"
                  className="flex flex-wrap gap-2 mb-4"
                >
                  <Badge variant="primary" className="bg-brand-primary">
                    {course.level}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-neutral-700 text-text-inverse border-none"
                  >
                    New
                  </Badge>
                </ScrollTrigger>

                <ScrollTrigger animation="slideUp" delay={0.1}>
                  <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                    {course.title}
                  </h1>
                </ScrollTrigger>

                <ScrollTrigger animation="slideUp" delay={0.2}>
                  <p className="text-lg text-text-inverse max-w-2xl opacity-90">
                    {course.description}
                  </p>
                </ScrollTrigger>

                <ScrollTrigger
                  animation="fade"
                  delay={0.3}
                  className="flex flex-wrap items-center gap-6 text-sm"
                >
                  <div className="flex items-center gap-1 text-warning">
                    <Star className="w-5 h-5 fill-current" />
                    <span className="font-bold text-text-inverse text-base">
                      {formatRating(course.rating)}
                    </span>
                    <span className="text-text-inverse opacity-80">
                      ({course.reviewCount.toLocaleString()} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-5 h-5 text-text-inverse opacity-80" />
                    <span className="text-text-inverse opacity-80">
                      {course.enrollmentCount.toLocaleString()} students
                      enrolled
                    </span>
                  </div>
                </ScrollTrigger>

                <ScrollTrigger
                  animation="fade"
                  delay={0.4}
                  className="flex flex-wrap items-center gap-6 text-sm text-text-inverse opacity-80"
                >
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 text-brand-primary-light" />
                    <span>
                      Created by{' '}
                      <span className="text-brand-primary-light font-medium">
                        {instructor?.name || 'Loading...'}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>
                      Last updated{' '}
                      {new Date(course.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    <span>English</span>
                  </div>
                </ScrollTrigger>
              </div>

              {/* Sticky Purchase Card (Mobile) */}
              <div className="lg:hidden">
                <ScrollTrigger animation="scale" delay={0.5}>
                  <Card className="p-6">
                    <div
                      className="relative group cursor-pointer mb-6 overflow-hidden rounded-lg"
                      onClick={() => setShowPreview(true)}
                    >
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <PlayCircle className="w-12 h-12 text-text-inverse" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-text-primary mb-6">
                      {course.price === 0
                        ? 'Free'
                        : `$${course.price.toFixed(2)}`}
                    </div>
                    <div className="space-y-3">
                      {isEnrolled ? (
                        <Link
                          to={`/courses/${course.id}/learn`}
                          className="block w-full"
                        >
                          <Button variant="primary" className="w-full py-4">
                            Go to Course
                          </Button>
                        </Link>
                      ) : (
                        <>
                          <Button
                            variant="primary"
                            className="w-full py-4"
                            onClick={handleCartAction}
                          >
                            {inCart ? 'Go to Cart' : 'Add to Cart'}
                          </Button>

                          <Button
                            variant="outline"
                            className="w-full py-4"
                            onClick={handleEnroll}
                          >
                            Enroll Now
                          </Button>
                        </>
                      )}
                    </div>
                  </Card>
                </ScrollTrigger>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* What you'll learn */}
              <ScrollTrigger animation="fade">
                <section className="p-6 border border-border-primary rounded-xl bg-surface-primary shadow-sm">
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    What you&apos;ll learn
                  </h2>
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.tags.map((skill) => (
                      <motion.div
                        key={skill}
                        variants={slideUp}
                        className="flex items-start gap-3"
                      >
                        <BadgeCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span className="text-text-secondary">{skill}</span>
                      </motion.div>
                    ))}
                  </StaggerContainer>
                </section>
              </ScrollTrigger>

              {/* Curriculum */}
              <ScrollTrigger animation="slideUp">
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-text-primary">
                      Course content
                    </h2>
                    <div className="text-sm text-text-tertiary">
                      {lessons.length} lessons •{' '}
                      {formatDuration(course.duration)}
                    </div>
                  </div>
                  <div className="border border-border-primary rounded-xl overflow-hidden shadow-sm">
                    <div className="p-4 bg-surface-secondary border-b border-border-primary flex items-center justify-between text-sm font-medium">
                      <span className="text-text-primary">All Lessons</span>
                      <button className="text-brand-primary hover:text-brand-primary-dark">
                        Expand all sections
                      </button>
                    </div>
                    <div className="p-4">
                      <ErrorBoundary>
                        <CurriculumList
                          courseId={course.id}
                          lessons={lessons}
                          isLocked={!isEnrolled}
                          onLessonClick={handleLessonClick}
                        />
                      </ErrorBoundary>
                    </div>
                  </div>
                </section>
              </ScrollTrigger>

              {/* Instructor */}
              <ScrollTrigger animation="slideUp">
                <section>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    Instructor
                  </h2>
                  {instructorLoading ? (
                    <Skeleton className="h-48 w-full" />
                  ) : instructor ? (
                    <ErrorBoundary>
                      <InstructorCard instructor={instructor} />
                    </ErrorBoundary>
                  ) : (
                    <p className="text-text-tertiary">
                      Instructor information unavailable.
                    </p>
                  )}
                </section>
              </ScrollTrigger>

              {/* Reviews */}
              <ScrollTrigger animation="slideUp">
                <section>
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-bold text-text-primary">
                      Student feedback
                    </h2>
                    <div className="flex items-center gap-2 bg-warning-light text-warning-dark px-3 py-1 rounded-full text-sm font-bold border border-warning/10">
                      <Star className="w-4 h-4 fill-current" />
                      {formatRating(course.rating)} Course Rating
                    </div>
                  </div>
                  <ErrorBoundary>
                    <ReviewList reviews={reviews} />
                  </ErrorBoundary>
                </section>
              </ScrollTrigger>

              {/* Related Courses */}
              <ScrollTrigger animation="fade">
                <section className="pt-12 border-t border-border-primary">
                  <ErrorBoundary>
                    <RelatedCourses
                      currentCourseId={course.id}
                      categoryId={course.categoryId}
                    />
                  </ErrorBoundary>
                </section>
              </ScrollTrigger>
            </div>

            {/* Sticky Purchase Card (Desktop) */}
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="sticky top-24"
              >
                <Card className="overflow-hidden shadow-xl border-border-primary">
                  <div
                    className="relative group cursor-pointer"
                    onClick={() => setShowPreview(true)}
                  >
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="w-16 h-16 text-text-inverse" />
                    </div>
                    <div className="absolute bottom-4 left-0 right-0 text-center text-text-inverse font-bold drop-shadow-lg">
                      Preview this course
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-3xl font-bold text-text-primary mb-6">
                      {course.price === 0
                        ? 'Free'
                        : `$${course.price.toFixed(2)}`}
                    </div>

                    <div className="space-y-4 mb-8">
                      {isEnrolled ? (
                        <Link
                          to={`/courses/${course.id}/learn`}
                          className="block w-full"
                        >
                          <Button
                            variant="primary"
                            className="w-full py-6 text-lg"
                          >
                            Continue Learning
                          </Button>
                        </Link>
                      ) : (
                        <>
                          <Button
                            variant="primary"
                            className="w-full py-6 text-lg"
                            onClick={handleCartAction}
                          >
                            {inCart ? 'Go to Cart' : 'Add to Cart'}
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full py-4 font-bold"
                            onClick={handleEnroll}
                          >
                            Enroll Now
                          </Button>
                        </>
                      )}
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-bold text-text-primary text-sm uppercase tracking-wider">
                        This course includes:
                      </h4>
                      <ul className="space-y-3 text-sm text-text-secondary">
                        <li className="flex items-center gap-3">
                          <PlayCircle className="w-5 h-5 text-text-tertiary" />
                          <span>
                            {formatDuration(course.duration)} on-demand video
                          </span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Layout className="w-5 h-5 text-text-tertiary" />
                          <span>{lessons.length} downloadable resources</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <Languages className="w-5 h-5 text-text-tertiary" />
                          <span>Full lifetime access</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <BadgeCheck className="w-5 h-5 text-text-tertiary" />
                          <span>Certificate of completion</span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-8 pt-8 border-t border-border-secondary flex items-center justify-between">
                      <ExternalLink
                        href={`https://twitter.com/intent/tweet?text=Check out this course: ${course.title}&url=${window.location.href}`}
                        className="text-sm font-bold text-text-primary hover:text-brand-primary transition-colors"
                      >
                        Share
                      </ExternalLink>
                      <button
                        onClick={() =>
                          openModal({
                            title: 'Gift Course',
                            message:
                              'The gifting feature is not available in this demo environment. In a full production application, this would allow you to purchase this course for someone else.',
                          })
                        }
                        className="text-sm font-bold text-text-primary hover:text-brand-primary transition-colors"
                      >
                        Gift this course
                      </button>
                      <button
                        onClick={() =>
                          openModal({
                            title: 'Apply Coupon',
                            message:
                              'The coupon system is not available in this demo environment. In a full production application, this would allow you to apply discount codes to your purchase.',
                          })
                        }
                        className="text-sm font-bold text-text-primary hover:text-brand-primary transition-colors"
                      >
                        Apply Coupon
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
        <Modal
          isOpen={showPreview}
          onClose={() => setShowPreview(false)}
          size="xl"
          className="p-0 border-none bg-black overflow-hidden"
        >
          <ModalHeader
            onClose={() => setShowPreview(false)}
            className="bg-neutral-900 border-neutral-800 py-3"
          >
            <ModalTitle className="text-text-inverse text-base">
              Course Preview: {course.title}
            </ModalTitle>
          </ModalHeader>
          <ModalContent className="p-0 bg-black">
            {previewLesson?.videoUrl ? (
              <VideoPlayer
                url={previewLesson.videoUrl}
                title={`${course.title} Preview`}
                className="rounded-none shadow-none border-none"
              />
            ) : (
              <div className="aspect-video flex items-center justify-center text-text-tertiary bg-neutral-900">
                <p>Preview video not available for this course.</p>
              </div>
            )}
          </ModalContent>
      </Modal>
    </div>
  );
};

export default CourseDetail;
