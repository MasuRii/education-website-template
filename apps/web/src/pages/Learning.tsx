import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Circle,
  Menu,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import { SlideIn, StaggerContainer } from '../animations';
import { LessonSidebar, Notes, VideoPlayer } from '../components/Features';
import {
  Button,
  EmptyState,
  ErrorAlert,
  ErrorBoundary,
  GeneralIllustration,
  Spinner,
} from '../components/UI';
import { useCourse } from '../hooks/useCourse';
import { useLessons } from '../hooks/useLessons';
import { useProgressStore } from '../store/useProgressStore';

const Learning: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const lessonId = searchParams.get('lesson');
  const navigate = useNavigate();

  const {
    course,
    loading: courseLoading,
    error: courseError,
    refetch: refetchCourse,
  } = useCourse(id);
  const {
    lessons,
    loading: lessonsLoading,
    error: lessonsError,
    refetch: refetchLessons,
  } = useLessons(id);

  const {
    markLessonComplete,
    isLessonCompleted,
    setLastAccessedLesson,
    lastAccessedLesson,
  } = useProgressStore();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Find current lesson
  const currentLesson =
    lessons.find((l) => l.id === lessonId) ||
    (lessons.length > 0 ? lessons[0] : null);

  useEffect(() => {
    if (id && currentLesson) {
      setLastAccessedLesson(id, currentLesson.id);
    }
  }, [id, currentLesson, setLastAccessedLesson]);

  // Redirect to last accessed lesson if no lesson in URL
  useEffect(() => {
    if (!id) return;

    const lastId = lastAccessedLesson[id];
    if (!lessonId && lastId && lessons.length > 0) {
      if (lessons.some((l) => l.id === lastId)) {
        setSearchParams({ lesson: lastId });
      } else {
        setSearchParams({ lesson: lessons[0]!.id });
      }
    } else if (!lessonId && lessons.length > 0) {
      setSearchParams({ lesson: lessons[0]!.id });
    }
  }, [id, lessonId, lastAccessedLesson, lessons, setSearchParams]);

  if (courseError || lessonsError) {
    return (
      <div className="flex h-[80vh] items-center justify-center p-4">
        <ErrorAlert
          title="Failed to load lesson content"
          message={courseError?.message || lessonsError?.message}
          onRetry={() => {
            if (courseError) refetchCourse();
            if (lessonsError) refetchLessons();
          }}
        />
      </div>
    );
  }

  if (courseLoading || lessonsLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!course || lessons.length === 0) {
    return (
      <div className="flex h-[80vh] items-center justify-center p-4">
        <EmptyState
          illustration={<GeneralIllustration />}
          title="Course not found"
          description="We couldn't find the course or lessons you're looking for."
          action={
            <Button
              onClick={() => navigate('/courses')}
              variant="outline"
              size="lg"
            >
              Back to Courses
            </Button>
          }
        />
      </div>
    );
  }

  const currentIndex = currentLesson
    ? lessons.findIndex((l) => l.id === currentLesson.id)
    : -1;
  const nextLesson = currentIndex !== -1 ? lessons[currentIndex + 1] : null;
  const prevLesson = currentIndex !== -1 ? lessons[currentIndex - 1] : null;

  const handleNext = () => {
    if (nextLesson) {
      setSearchParams({ lesson: nextLesson.id });
    }
  };

  const handlePrev = () => {
    if (prevLesson) {
      setSearchParams({ lesson: prevLesson.id });
    }
  };

  const handleToggleComplete = () => {
    if (id && currentLesson) {
      markLessonComplete(id, currentLesson.id, lessons.length);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      <ErrorBoundary>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-surface-primary border-b lg:px-6 shrink-0 z-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden"
              aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
            <h1 className="text-lg font-semibold truncate max-w-[200px] md:max-w-md">
              {course.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(`/courses/${id}`)}
              className="text-text-secondary hover:text-text-primary"
            >
              Back to Detail
            </Button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden relative">
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto bg-surface-secondary scroll-smooth">
            <StaggerContainer className="max-w-5xl p-4 mx-auto md:p-8">
              {currentLesson?.type === 'video' ? (
                <SlideIn direction="up">
                  <div className="mb-6 aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
                    <VideoPlayer url={currentLesson.videoUrl} />
                  </div>
                </SlideIn>
              ) : null}

              <SlideIn direction="up">
                <div className="p-6 bg-surface-primary border rounded-xl shadow-sm">
                  <div className="flex flex-col justify-between gap-4 mb-6 md:flex-row md:items-center">
                    <h2 className="text-2xl font-bold">
                      {currentLesson?.title}
                    </h2>
                    <Button
                      variant={
                        id &&
                        currentLesson &&
                        isLessonCompleted(id, currentLesson.id)
                          ? 'success'
                          : 'outline'
                      }
                      onClick={handleToggleComplete}
                      leftIcon={
                        id &&
                        currentLesson &&
                        isLessonCompleted(id, currentLesson.id) ? (
                          <CheckCircle size={18} />
                        ) : (
                          <Circle size={18} />
                        )
                      }
                    >
                      {id &&
                      currentLesson &&
                      isLessonCompleted(id, currentLesson.id)
                        ? 'Completed'
                        : 'Mark as Complete'}
                    </Button>
                  </div>

                  <div
                    className="prose prose-blue max-w-none"
                    dangerouslySetInnerHTML={{
                      __html: currentLesson?.content || '',
                    }}
                  />
                </div>
              </SlideIn>

              {/* Notes Section */}
              {id && currentLesson && (
                <SlideIn direction="up">
                  <ErrorBoundary>
                    <Notes courseId={id} lessonId={currentLesson.id} />
                  </ErrorBoundary>
                </SlideIn>
              )}

              {/* Navigation Buttons */}
              <SlideIn direction="up">
                <div className="flex items-center justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handlePrev}
                    disabled={!prevLesson}
                    leftIcon={<ChevronLeft size={20} />}
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!nextLesson}
                    rightIcon={<ChevronRight size={20} />}
                  >
                    Next Lesson
                  </Button>
                </div>
              </SlideIn>
            </StaggerContainer>
          </div>

          {/* Sidebar Overlay for Mobile */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-20 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* Sidebar */}
          <ErrorBoundary>
            <LessonSidebar
              courseId={id || ''}
              lessons={lessons}
              currentLessonId={currentLesson?.id}
              isOpen={isSidebarOpen}
              onSelectLesson={(lessonId) => {
                setSearchParams({ lesson: lessonId });
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
            />
          </ErrorBoundary>
        </div>
      </ErrorBoundary>
    </div>
  );
};

export default Learning;
