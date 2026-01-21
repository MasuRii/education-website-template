import { useStore } from '@nanostores/react';
import React, { useMemo, useState } from 'react';

import { progress } from '../stores/progressStore';
import { user } from '../stores/userStore';
import type { Course, User } from '../types';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Input } from './ui/Input';
import { ProgressBar } from './ui/ProgressBar';

interface MyCoursesContentProps {
  allCourses: Course[];
}

type EnrolledCourse = Course & { progress: number; isCompleted: boolean };

type TabType = 'all' | 'in-progress' | 'completed' | 'wishlist';

export const MyCoursesContent: React.FC<MyCoursesContentProps> = ({ allCourses }) => {
  const base = (import.meta.env.BASE_URL || '').replace(/\/$/, '');
  const $user = useStore(user);
  const $progress = useStore(progress);
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // If no user is logged in, use a mock "Alice Johnson" for demo purposes
  const currentUser: User = $user || {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    avatar: 'https://i.pravatar.cc/150?u=user-1',
    role: 'admin',
    enrolledCourses: ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13', 'ce65cc10-431c-480a-996d-4a903b1d64a2'],
    completedCourses: ['bc2f1680-4a7c-44f1-849f-eef2c9f8f4d1', '5d0d8dd7-4bab-40aa-adde-54f7a95cfa13'],
    wishlist: ['407e32a6-2917-48f5-9302-398284693b27'],
    createdAt: new Date().toISOString(),
  };

  const enrolledCoursesData = useMemo(() => {
    return currentUser.enrolledCourses.map(id => {
      const course = allCourses.find(c => c.id === id);
      if (!course) return null;
      const courseProgress = $progress.courseProgress[id] || 0;
      return {
        ...course,
        progress: courseProgress,
        isCompleted: currentUser.completedCourses.includes(id) || courseProgress === 100
      };
    }).filter(Boolean) as EnrolledCourse[];
  }, [$progress.courseProgress, allCourses, currentUser.completedCourses, currentUser.enrolledCourses]);

  const wishlistData = useMemo(() => {
    return (currentUser.wishlist || []).map(id => {
      return allCourses.find(c => c.id === id);
    }).filter(Boolean) as Course[];
  }, [allCourses, currentUser.wishlist]);

  const filteredCourses = useMemo(() => {
    let courses: (Course | EnrolledCourse)[] = enrolledCoursesData;
    
    if (activeTab === 'in-progress') {
      courses = enrolledCoursesData.filter(c => !c.isCompleted);
    } else if (activeTab === 'completed') {
      courses = enrolledCoursesData.filter(c => c.isCompleted);
    } else if (activeTab === 'wishlist') {
      return wishlistData.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return courses.filter(c => 
      c.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [enrolledCoursesData, wishlistData, activeTab, searchQuery]);

  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: 'all', label: 'All Courses', count: enrolledCoursesData.length },
    { id: 'in-progress', label: 'In Progress', count: enrolledCoursesData.filter(c => !c.isCompleted).length },
    { id: 'completed', label: 'Completed', count: enrolledCoursesData.filter(c => c.isCompleted).length },
    { id: 'wishlist', label: 'Wishlist', count: wishlistData.length },
  ];

  const isEnrolled = (course: Course | EnrolledCourse): course is EnrolledCourse => {
    return 'progress' in course;
  };

  return (
    <div className="space-y-8">
      {/* Search and Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex bg-surface-primary p-1 rounded-xl border border-border-subtle overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-secondary'
              }`}
            >
              {tab.label}
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-surface-secondary text-text-tertiary'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <div className="w-full md:w-72">
          <Input
            placeholder="Search your courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <Card key={course.id} hover className="flex flex-col h-full overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                />
                {isEnrolled(course) && (
                  <div className="absolute top-3 right-3">
                    <Badge variant={course.isCompleted ? 'success' : 'primary'}>
                      {course.isCompleted ? 'Completed' : 'In Progress'}
                    </Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-text-primary line-clamp-2 mb-2">
                  {course.title}
                </h3>
                
                {!isEnrolled(course) ? (
                  <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl font-bold text-brand-primary">${course.price}</span>
                      <span className="text-sm text-text-tertiary line-through">${(course.price * 1.5).toFixed(2)}</span>
                    </div>
                    <Button 
                      variant="primary" 
                      className="w-full"
                      onClick={() => window.location.href = `${base}/courses/${course.id}`}
                    >
                      View Course
                    </Button>
                  </div>
                ) : (
                  <div className="mt-auto space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-text-secondary">Progress</span>
                        <span className="text-brand-primary">{course.progress}%</span>
                      </div>
                      <ProgressBar value={course.progress} size="sm" />
                    </div>
                    <Button 
                      variant={course.isCompleted ? 'outline' : 'primary'} 
                      className="w-full"
                      onClick={() => window.location.href = `${base}/courses/${course.id}`}
                    >
                      {course.isCompleted ? 'Review Course' : 'Continue Learning'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="bg-surface-primary rounded-2xl p-12 text-center border-2 border-dashed border-border-subtle">
          <div className="w-16 h-16 bg-surface-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
            {activeTab === 'wishlist' ? '❤️' : '📚'}
          </div>
          <h3 className="text-xl font-bold text-text-primary mb-2">No courses found</h3>
          <p className="text-text-secondary mb-6 max-w-sm mx-auto">
            {searchQuery 
              ? `We couldn't find any courses matching "${searchQuery}" in this category.`
              : activeTab === 'wishlist' 
                 ? "Your wishlist is empty. Explore our catalog and save courses you're interested in!"
                 : "You haven't enrolled in any courses in this category yet."}
          </p>
          <Button variant="primary" onClick={() => window.location.href = `${base}/courses`}>
            Browse Catalog
          </Button>
        </div>
      )}

    </div>
  );
};
