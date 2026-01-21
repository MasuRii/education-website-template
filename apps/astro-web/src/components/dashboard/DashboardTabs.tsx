import { AnimatePresence,motion } from 'framer-motion';
import React, { useState } from 'react';

import type { Category, Course, Instructor } from '../../types';
import { InstructorDashboard } from './InstructorDashboard';
import { StudentDashboard } from './StudentDashboard';

interface DashboardTabsProps {
  allCourses: Course[];
  categories: Category[];
  instructors: Instructor[];
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({
  allCourses,
  categories,
  instructors
}) => {
  const [activeTab, setActiveTab] = useState<'student' | 'instructor'>('student');

  return (
    <div className="space-y-8">
      <div className="flex p-1 bg-surface-secondary rounded-xl w-fit border border-border-primary">
        <button
          onClick={() => setActiveTab('student')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'student'
              ? 'bg-surface-primary text-brand-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Student View
        </button>
        <button
          onClick={() => setActiveTab('instructor')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'instructor'
              ? 'bg-surface-primary text-brand-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Instructor View
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'student' ? (
            <StudentDashboard 
              allCourses={allCourses} 
              categories={categories} 
              instructors={instructors} 
            />
          ) : (
            <InstructorDashboard 
              allCourses={allCourses} 
              categories={categories} 
              instructors={instructors} 
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
