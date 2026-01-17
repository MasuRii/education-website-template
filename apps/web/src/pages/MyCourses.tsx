import { Award, Search } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CourseCard, SearchBar } from '../components/Features';
import { Button, Card, Spinner, Tabs, TabsContent, TabsList, TabsTrigger } from '../components/UI';
import { useCourses } from '../hooks/useCourses';
import { useProgressStore } from '../store/useProgressStore';
import { useUserStore } from '../store/useUserStore';

const MyCourses: React.FC = () => {
  const navigate = useNavigate();
  const { courses, loading: coursesLoading } = useCourses();
  const { enrolledCourses, isAuthenticated } = useUserStore();
  const { courseProgress } = useProgressStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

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

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Courses</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Please log in to see your enrolled courses and track your progress.
          </p>
          <Button onClick={() => navigate('/login')}>Log In Now</Button>
        </div>
      </div>
    );
  }

  if (coursesLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Learning</h1>
          <p className="text-gray-600 mt-1">
            Track your progress and continue where you left off.
          </p>
        </div>
        
        <div className="w-full md:w-80">
          <SearchBar 
            placeholder="Search my courses..." 
            onSearch={setSearchQuery}
          />
        </div>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-8">
          <TabsTrigger value="all">
            All Courses ({myCourses.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  progress={courseProgress[course.id] || 0}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <div className="max-w-sm mx-auto">
                <Search className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {searchQuery ? 'No matching courses' : 'No courses found'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery 
                    ? `We couldn't find any courses matching "${searchQuery}" in this category.`
                    : activeTab === 'all' 
                      ? "You haven't enrolled in any courses yet. Start exploring our catalog!"
                      : `You don't have any courses in the ${activeTab} category.`}
                </p>
                <Button variant="outline" onClick={() => navigate('/courses')}>
                  Explore Courses
                </Button>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Certificates Section */}
      {myCourses.some(c => (courseProgress[c.id] || 0) === 100) && (
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Certificates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myCourses
              .filter(c => (courseProgress[c.id] || 0) === 100)
              .map(course => (
                <Card key={`cert-${course.id}`} className="p-6 flex items-start gap-4 border-primary-100 bg-primary-50/30">
                  <div className="p-3 bg-primary-100 text-primary-600 rounded-xl">
                    <Award size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">Completed on {new Date().toLocaleDateString()}</p>
                    <Button size="sm" variant="outline" className="bg-white">
                      Download PDF
                    </Button>
                  </div>
                </Card>
              ))
            }
          </div>
        </div>
      )}

      {/* Recommended Section for empty state or footer */}
      {myCourses.length > 0 && (
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
            <Button variant="ghost" onClick={() => navigate('/courses')}>
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-80">
            {courses
              .filter(c => !enrolledCourses.includes(c.id))
              .slice(0, 4)
              .map(course => (
                <CourseCard key={course.id} course={course} />
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCourses;
