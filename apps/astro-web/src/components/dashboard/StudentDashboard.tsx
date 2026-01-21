import { useStore } from '@nanostores/react';
import { motion } from 'framer-motion';
import React, { useMemo } from 'react';

import { progress } from '../../stores/progressStore';
import { user } from '../../stores/userStore';
import type { Category, Course, Instructor, User } from '../../types';
import { LearningChart } from '../analytics/LearningChart';
import { AchievementBadgeCollection } from '../badge/AchievementBadgeCollection';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card, CardContent, CardFooter } from '../ui/Card';
import { CircularProgress } from '../ui/CircularProgress';
import { ProgressBar } from '../ui/ProgressBar';
import { ProgressWidget } from './ProgressWidget';


interface StudentDashboardProps {
  allCourses: Course[];
  categories: Category[];
  instructors: Instructor[];
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ 
  allCourses,
  categories,
  instructors
}) => {
  const base = (import.meta.env.BASE_URL || '').replace(/\/$/, '');
  const $user = useStore(user);
  const $progress = useStore(progress);

  // If no user is logged in, use a mock "Alice Johnson" for demo purposes
  const currentUser: User = $user || {
    id: 'user-1',
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    avatar: 'https://i.pravatar.cc/150?u=user-1',
    role: 'student',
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
    }).filter(Boolean) as (Course & { progress: number; isCompleted: boolean })[];
  }, [$progress.courseProgress, allCourses, currentUser.completedCourses, currentUser.enrolledCourses]);

  const recommendedCourses = useMemo(() => {
    // Simple recommendation logic: courses not enrolled in, sorted by rating
    return allCourses
      .filter(c => !currentUser.enrolledCourses.includes(c.id))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }, [allCourses, currentUser.enrolledCourses]);

  const stats = {
    totalEnrolled: currentUser.enrolledCourses.length,
    completed: currentUser.completedCourses.length,
    inProgress: currentUser.enrolledCourses.length - currentUser.completedCourses.length,
    avgProgress: enrolledCoursesData.length > 0 
      ? Math.round(enrolledCoursesData.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCoursesData.length)
      : 0
  };

  const getInstructor = (id: string) => instructors.find(i => i.id === id);
  const getCategory = (id: string) => categories.find(c => c.id === id);

  const badgeData = useMemo(() => [
    {
      id: 'badge-1',
      name: 'Fast Learner',
      description: 'Completed 3 lessons in a single day',
      type: 'streak' as const,
      rarity: 'rare' as const,
      unlockedAt: '2026-01-19T10:00:00.000Z',
    },
    {
      id: 'badge-2',
      name: 'React Pioneer',
      description: 'Completed the Introduction to React course',
      type: 'completion' as const,
      rarity: 'common' as const,
      unlockedAt: '2026-01-15T10:00:00.000Z',
    },
    {
      id: 'badge-3',
      name: 'Top Contributor',
      description: 'Provided 10 helpful answers in the community',
      type: 'special' as const,
      rarity: 'epic' as const,
      unlockedAt: '2026-01-08T10:00:00.000Z',
    },
    {
      id: 'badge-4',
      name: 'Master of UI',
      description: 'Achieved 100% on Advanced CSS Mastery assessment',
      type: 'skill' as const,
      rarity: 'legendary' as const,
      unlockedAt: '2026-01-20T10:00:00.000Z',
      isNew: true
    }
  ], []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-text-primary">
            Welcome back, {currentUser.name}! 👋
          </h2>
          <p className="text-text-secondary">
            You have {stats.inProgress} courses in progress. Keep up the great work!
          </p>
        </div>
        <Button variant="primary" onClick={() => window.location.href = `${base}/courses`}>
          Explore New Courses
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary text-xl">
                📚
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Courses Enrolled</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalEnrolled}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center text-success text-xl">
                ✅
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Completed</p>
                <p className="text-2xl font-bold text-text-primary">{stats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center text-brand-secondary text-xl">
                ⚡
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">In Progress</p>
                <p className="text-2xl font-bold text-text-primary">{stats.inProgress}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <CircularProgress 
                value={stats.avgProgress} 
                size="sm" 
                showValue 
                variant="warning"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Avg. Progress</p>
                <p className="text-2xl font-bold text-text-primary">{stats.avgProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Continue Learning */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-text-primary">Continue Learning</h3>
            <a href={`${base}/my-courses`} className="text-brand-primary text-sm font-medium hover:underline">View All</a>
          </div>

          <div className="space-y-4">
            {enrolledCoursesData.length > 0 ? (
              enrolledCoursesData.map(course => (
                <Card key={course.id} hover className="cursor-pointer" onClick={() => window.location.href = `${base}/courses/${course.id}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-full sm:w-20 h-40 sm:h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow w-full">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-bold text-text-primary line-clamp-1">{course.title}</h4>
                          <Badge variant={course.isCompleted ? 'success' : 'primary'} size="sm" className="shrink-0">
                            {course.isCompleted ? 'Completed' : 'In Progress'}
                          </Badge>
                        </div>
                        <ProgressBar value={course.progress} size="sm" showValue className="mt-2" />
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-xs text-text-tertiary">Last accessed 2 days ago</span>
                          <span className="text-xs font-bold text-brand-primary">Continue Lesson →</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="bg-surface-secondary/30 rounded-2xl p-8 text-center border-2 border-dashed border-border-subtle">
                <p className="text-text-secondary mb-4">You haven&apos;t enrolled in any courses yet.</p>
                <Button variant="outline" onClick={() => window.location.href = `${base}/courses`}>Browse Courses</Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Activity & Quick Goal */}
        <motion.div variants={itemVariants} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-text-primary">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { type: 'complete', text: 'Completed "Introduction to React" lesson', time: '2 hours ago' },
                { type: 'enroll', text: 'Enrolled in "Advanced CSS Mastery"', time: 'Yesterday' },
                { type: 'badge', text: 'Earned "Fast Learner" badge', time: '3 days ago' },
                { type: 'quiz', text: 'Scored 90% on "UI Patterns" quiz', time: '4 days ago' }
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-brand-primary flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-text-primary leading-tight">{activity.text}</p>
                    <p className="text-xs text-text-tertiary mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-primary/5 rounded-2xl p-6 border border-brand-primary/10">
            <h4 className="font-bold text-brand-primary mb-2">Learning Goal</h4>
            <p className="text-sm text-text-secondary mb-4">You&apos;re 2 courses away from your monthly goal!</p>
            <ProgressBar value={50} variant="primary" size="sm" showValue />
          </div>

          <div className="bg-success/5 rounded-2xl p-6 border border-success/10 flex items-center gap-4">
            <CircularProgress value={75} variant="success" size="sm">
              <span className="text-xs font-bold text-success">6/8</span>
            </CircularProgress>
            <div>
              <h4 className="font-bold text-success mb-0.5">Weekly Streak</h4>
              <p className="text-xs text-text-secondary">6 days in a row!</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Detailed Progress Visualization */}
      <motion.div variants={itemVariants} className="space-y-6">
        <h3 className="text-xl font-bold text-text-primary">Learning Analytics</h3>
        <div className="grid grid-cols-1 gap-8">
          <ProgressWidget />
          <LearningChart />
        </div>
      </motion.div>


      {/* Recommended Courses Section */}
      <motion.div variants={itemVariants} className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-text-primary">Recommended for You</h3>
          <Button variant="ghost" size="sm" onClick={() => window.location.href = `${base}/courses`}>View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedCourses.map(course => {
            const instructor = getInstructor(course.instructorId);
            const category = getCategory(course.categoryId);
            return (
              <Card key={course.id} hover className="h-full flex flex-col group" onClick={() => window.location.href = `${base}/courses/${course.id}`}>
                <div className="aspect-video relative overflow-hidden rounded-t-xl">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <Badge variant="secondary" className="absolute top-2 left-2 bg-surface-primary/80 backdrop-blur-sm">
                    {category?.name}
                  </Badge>
                </div>
                <CardContent className="p-4 flex-grow">
                  <h4 className="font-bold text-text-primary line-clamp-2 mb-2 group-hover:text-brand-primary transition-colors">
                    {course.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-auto">
                    <Avatar src={instructor?.avatar} alt={instructor?.name} size="xs" />
                    <span className="text-xs text-text-secondary">{instructor?.name}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-brand-secondary">★</span>
                    <span className="text-xs font-bold text-text-primary">{course.rating}</span>
                  </div>
                  <span className="text-sm font-bold text-text-primary">${course.price}</span>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </motion.div>

      {/* Achievements Section */}
      <motion.div variants={itemVariants} className="pt-8 border-t border-border-primary">
        <AchievementBadgeCollection 
          badges={badgeData}
        />
      </motion.div>
    </motion.div>
  );
};
