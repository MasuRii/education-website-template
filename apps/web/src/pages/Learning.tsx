import { CheckCircle, ChevronLeft, ChevronRight, Circle, FileText, HelpCircle,Menu, PlayCircle, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

import VideoPlayer from '../components/Features/VideoPlayer';
import { Spinner } from '../components/UI';
import { useCourse } from '../hooks/useCourse';
import { useLessons } from '../hooks/useLessons';
import { useProgressStore } from '../store/useProgressStore';
import { cn } from '../utils';

const Learning: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const lessonId = searchParams.get('lesson');
  const navigate = useNavigate();

  const { course, loading: courseLoading } = useCourse(id);
  const { lessons, loading: lessonsLoading } = useLessons(id);

  const { markLessonComplete, isLessonCompleted, setLastAccessedLesson, lastAccessedLesson, getCourseProgress } = useProgressStore();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Find current lesson
  const currentLesson = lessons.find(l => l.id === lessonId) || (lessons.length > 0 ? lessons[0] : null);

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
        if (lessons.some(l => l.id === lastId)) {
            setSearchParams({ lesson: lastId });
        } else {
            setSearchParams({ lesson: lessons[0]!.id });
        }
    } else if (!lessonId && lessons.length > 0) {
        setSearchParams({ lesson: lessons[0]!.id });
    }
  }, [id, lessonId, lastAccessedLesson, lessons, setSearchParams]);

  if (courseLoading || lessonsLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!course || lessons.length === 0) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <p className="mt-2 text-gray-600">We couldn&apos;t find the course you&apos;re looking for.</p>
        <button 
          onClick={() => navigate('/courses')}
          className="mt-4 text-primary hover:underline"
        >
          Back to Courses
        </button>
      </div>
    );
  }

  const currentIndex = currentLesson ? lessons.findIndex(l => l.id === currentLesson.id) : -1;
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

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircle size={18} />;
      case 'text': return <FileText size={18} />;
      case 'quiz': return <HelpCircle size={18} />;
      default: return <Circle size={18} />;
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b lg:px-6 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 transition-colors rounded-lg lg:hidden hover:bg-gray-100"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h1 className="text-lg font-semibold truncate max-w-[200px] md:max-w-md">
            {course.title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
            <button
                onClick={() => navigate(`/courses/${id}`)}
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
                Back to Detail
            </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-5xl p-4 mx-auto md:p-8">
            {currentLesson?.type === 'video' ? (
              <div className="mb-6 aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
                <VideoPlayer url={currentLesson.videoUrl} />
              </div>
            ) : null}

            <div className="p-6 bg-white border rounded-xl shadow-sm">
              <div className="flex flex-col justify-between gap-4 mb-6 md:flex-row md:items-center">
                <h2 className="text-2xl font-bold">{currentLesson?.title}</h2>
                <button
                    onClick={handleToggleComplete}
                    className={cn(
                        'flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors rounded-lg border',
                        id && currentLesson && isLessonCompleted(id, currentLesson.id)
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    )}
                >
                    {id && currentLesson && isLessonCompleted(id, currentLesson.id) ? (
                        <>
                            <CheckCircle size={18} />
                            Completed
                        </>
                    ) : (
                        <>
                            <Circle size={18} />
                            Mark as Complete
                        </>
                    )}
                </button>
              </div>

              <div 
                className="prose prose-blue max-w-none"
                dangerouslySetInnerHTML={{ __html: currentLesson?.content || '' }}
              />
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={handlePrev}
                disabled={!prevLesson}
                className="flex items-center gap-2 px-4 py-2 font-semibold text-gray-700 transition-colors bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!nextLesson}
                className="flex items-center gap-2 px-6 py-2 font-semibold text-white transition-colors rounded-lg bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Lesson
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Overlay for Mobile */}
        {isSidebarOpen && (
            <div 
                className="fixed inset-0 bg-black/50 z-10 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
            />
        )}

        {/* Sidebar */}
        <div className={cn(
          'fixed inset-y-0 right-0 z-20 w-80 bg-white border-l transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-0',
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        )}>
          <div className="flex flex-col h-full">
            <div className="p-4 border-b">
              <h3 className="font-bold">Course Content</h3>
              <div className="mt-2 text-xs text-gray-500">
                  {id && `${getCourseProgress(id)}% Complete`}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => {
                      setSearchParams({ lesson: lesson.id });
                      if (window.innerWidth < 1024) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-start gap-3 p-4 text-left border-b transition-colors hover:bg-gray-50',
                    currentLesson?.id === lesson.id ? 'bg-blue-50/50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'
                  )}
                >
                  <div className="mt-1 shrink-0">
                    {id && isLessonCompleted(id, lesson.id) ? (
                      <CheckCircle size={18} className="text-green-500" />
                    ) : (
                      <div className="text-gray-400">
                        {getLessonIcon(lesson.type)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                        'text-sm font-medium leading-tight',
                        currentLesson?.id === lesson.id ? 'text-primary' : 'text-gray-900'
                    )}>
                      {index + 1}. {lesson.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{lesson.duration}m</span>
                        <span className="text-xs text-gray-500 uppercase">{lesson.type}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;
