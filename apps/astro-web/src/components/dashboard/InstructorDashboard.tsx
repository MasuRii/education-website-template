import { useStore } from '@nanostores/react';
import { motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';

import { user } from '../../stores/userStore';
import type { Category, Course, Instructor } from '../../types';
import { TimeDistributionChart,WeeklyProgressChart } from '../analytics/LearningChart';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';


interface InstructorDashboardProps {
  allCourses: Course[];
  categories: Category[];
  instructors: Instructor[];
}

export const InstructorDashboard: React.FC<InstructorDashboardProps> = ({
  allCourses,
  categories: _categories,
  instructors
}) => {
  const $user = useStore(user);
  const [dateRange, setDateRange] = useState('7d');

  // Mock instructor data if not logged in as instructor
  const currentInstructor = useMemo(() => {
    if ($user?.role === 'instructor') {
      return instructors.find(i => i.id === $user.id) || instructors[0];
    }
    // For demo purposes, if no user or user is student, we show the first instructor's data
    return instructors[0]; 
  }, [$user, instructors]);

  const instructorCourses = useMemo(() => {
    if (!currentInstructor) return [];
    return allCourses.filter(c => c.instructorId === currentInstructor.id);
  }, [allCourses, currentInstructor]);

  const stats = useMemo(() => {
    if (!currentInstructor) return { totalStudents: 0, avgRating: 0, totalRevenue: 0, completionRate: 0 };
    const totalStudents = instructorCourses.reduce((acc, c) => acc + c.enrollmentCount, 0);
    const avgRating = instructorCourses.length > 0
      ? Number((instructorCourses.reduce((acc, c) => acc + c.rating, 0) / instructorCourses.length).toFixed(1))
      : 0;
    const totalRevenue = instructorCourses.reduce((acc, c) => acc + (c.price * c.enrollmentCount), 0);
    const completionRate = 78; // Mocked for now

    return {
      totalStudents,
      avgRating,
      totalRevenue,
      completionRate
    };
  }, [instructorCourses, currentInstructor]);

  if (!currentInstructor) {
    return (
      <div className="p-12 text-center bg-surface-secondary rounded-2xl">
        <p className="text-text-secondary">No instructor data available.</p>
      </div>
    );
  }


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
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-text-primary">
            Instructor Dashboard - {currentInstructor.name}
          </h2>
          <p className="text-text-secondary">
            Manage your courses and track student performance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            aria-label="Select analytics date range"
            className="bg-surface-secondary border border-border-primary rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary cursor-pointer hover:border-brand-primary transition-colors"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
          <Button variant="primary">Create Course</Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary text-xl">
                👥
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Total Students</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalStudents.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center text-success text-xl">
                📈
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Completion Rate</p>
                <p className="text-2xl font-bold text-text-primary">{stats.completionRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center text-brand-secondary text-xl font-bold">
                $
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Total Revenue</p>
                <p className="text-2xl font-bold text-text-primary">${stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-warning/10 rounded-xl flex items-center justify-center text-warning text-xl">
                ★
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-text-secondary truncate">Avg. Rating</p>
                <p className="text-2xl font-bold text-text-primary">{stats.avgRating}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Your Courses */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-text-primary">Your Courses</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>

          <div className="space-y-4">
            {instructorCourses.length > 0 ? (
              instructorCourses.map(course => (
                <Card key={course.id} hover className="cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-full sm:w-24 h-24 sm:h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow w-full">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <h4 className="font-bold text-text-primary line-clamp-1">{course.title}</h4>
                            <p className="text-xs text-text-tertiary">{course.enrollmentCount} Students enrolled</p>
                          </div>
                          <Badge variant={course.isPublished ? 'success' : 'secondary'} size="sm">
                            {course.isPublished ? 'Published' : 'Draft'}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-4 text-xs text-text-secondary">
                            <span className="flex items-center gap-1">
                              <span className="text-brand-secondary">★</span> {course.rating}
                            </span>
                            <span>${course.price}</span>
                          </div>
                          <span className="text-xs font-bold text-brand-primary">Edit Course →</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="bg-surface-secondary/30 rounded-2xl p-12 text-center border-2 border-dashed border-border-subtle">
                <p className="text-text-secondary mb-4">You haven&apos;t created any courses yet.</p>
                <Button variant="primary">Create Your First Course</Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Student Feedback */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="text-xl font-bold text-text-primary">Student Feedback</h3>
          <div className="space-y-4">
            {[
              { name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/150?u=sarah', rating: 5, comment: 'Amazing course! Very clear and concise.', time: '2h ago' },
              { name: 'David Chen', avatar: 'https://i.pravatar.cc/150?u=david', rating: 4, comment: 'Great content, but would love more examples.', time: '5h ago' },
              { name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?u=emma', rating: 5, comment: 'Exactly what I was looking for. Highly recommended.', time: 'Yesterday' }
            ].map((feedback, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar src={feedback.avatar} alt={feedback.name} size="sm" />
                    <div className="flex-grow">
                      <div className="flex items-center justify-between">
                        <h5 className="text-sm font-bold text-text-primary">{feedback.name}</h5>
                        <span className="text-[10px] text-text-tertiary">{feedback.time}</span>
                      </div>
                      <div className="flex text-brand-secondary text-[10px] mb-1">
                        {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}
                      </div>
                      <p className="text-xs text-text-secondary line-clamp-2">{feedback.comment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button variant="outline" className="w-full">View All Reviews</Button>
        </motion.div>
      </div>

      {/* Analytics Section */}
      <motion.div variants={itemVariants} className="space-y-6">
        <h3 className="text-xl font-bold text-text-primary">Enrollment & Revenue Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <h4 className="text-sm font-medium text-text-secondary mb-4">Student Enrollment Trends</h4>
              <WeeklyProgressChart />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h4 className="text-sm font-medium text-text-secondary mb-4">Course Revenue Distribution</h4>
              <TimeDistributionChart />
            </CardContent>
          </Card>
        </div>
      </motion.div>

    </motion.div>
  );
};
