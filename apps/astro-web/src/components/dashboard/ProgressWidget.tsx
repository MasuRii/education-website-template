import { useStore } from '@nanostores/react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Target, Trophy } from 'lucide-react';
import React from 'react';

import { goalStore } from '../../stores/goalStore';
import { progress } from '../../stores/progressStore';
import { Card, CardContent } from '../ui/Card';
import { CircularProgress } from '../ui/CircularProgress';
import { ProgressBar } from '../ui/ProgressBar';

export const ProgressWidget: React.FC = () => {
  const $goal = useStore(goalStore);
  const $progress = useStore(progress);

  const courseIds = Object.keys($progress.courseProgress);
  const totalProgress = courseIds.length > 0
    ? Math.round(courseIds.reduce((acc, id) => acc + ($progress.courseProgress[id] || 0), 0) / courseIds.length)
    : 0;

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const maxDailyTime = Math.max(...$goal.dailyProgress, 60); // min 60 for scale

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overall Completion */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-text-primary flex items-center gap-2">
                <Trophy className="w-5 h-5 text-brand-primary" />
                Overall Completion
              </h4>
              <span className="text-sm font-medium text-text-secondary">{courseIds.length} Courses</span>
            </div>
            <div className="flex items-center gap-6">
              <CircularProgress 
                value={totalProgress} 
                size="lg" 
                showValue 
                variant="primary"
                strokeWidth={8}
              />
              <div className="space-y-2">
                <p className="text-sm text-text-secondary">
                  You have completed <span className="font-bold text-text-primary">{Math.round(totalProgress * courseIds.length / 100)}</span> out of <span className="font-bold text-text-primary">{courseIds.length}</span> course modules.
                </p>
                <div className="flex gap-2">
                  <div className="px-2 py-1 bg-brand-primary/10 rounded text-xs font-bold text-brand-primary">
                    Top 10%
                  </div>
                  <div className="px-2 py-1 bg-success/10 rounded text-xs font-bold text-success">
                    Consistent
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learning Streak */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-text-primary flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                Learning Streak
              </h4>
              <span className="text-sm font-medium text-orange-500">{$goal.dailyStreak} Days</span>
            </div>
            <div className="flex justify-between items-end h-24 gap-2 px-2">
              {$goal.dailyProgress.map((minutes, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(minutes / maxDailyTime) * 100}%` }}
                    className={`w-full min-h-[4px] rounded-t-sm ${
                      minutes > 0 ? 'bg-orange-500' : 'bg-surface-tertiary'
                    }`}
                  />
                  <span className="text-[10px] font-medium text-text-tertiary">{weekDays[i]}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-text-secondary text-center">
              {$goal.dailyStreak > 0 
                ? `You're on a ${$goal.dailyStreak} day streak! Keep it up.` 
                : 'Start learning today to begin your streak!'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weekly Goal */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-text-primary flex items-center gap-2">
                <Target className="w-5 h-5 text-success" />
                Weekly Goal
              </h4>
              <span className="text-sm font-medium text-text-secondary">
                {$goal.completedThisWeek} / {$goal.weeklyGoal} Lessons
              </span>
            </div>
            <ProgressBar 
              value={($goal.completedThisWeek / $goal.weeklyGoal) * 100} 
              variant="success" 
              size="md" 
              showValue 
              className="mb-4"
            />
            <p className="text-sm text-text-secondary">
              {($goal.completedThisWeek >= $goal.weeklyGoal) 
                ? "Congratulations! You've reached your weekly goal! 🚀" 
                : `You need ${$goal.weeklyGoal - $goal.completedThisWeek} more lessons to reach your goal.`}
            </p>
          </CardContent>
        </Card>

        {/* Time Spent */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-text-primary flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-secondary" />
                Time Spent
              </h4>
              <span className="text-sm font-medium text-text-secondary">
                {Math.floor($goal.timeSpentWeekly / 60)}h {$goal.timeSpentWeekly % 60}m
              </span>
            </div>
            <ProgressBar 
              value={($goal.timeSpentWeekly / $goal.weeklyTimeGoal) * 100} 
              variant="secondary" 
              size="md" 
              showValue 
              className="mb-4"
            />
            <div className="flex justify-between items-center text-xs text-text-tertiary">
              <span>Goal: {Math.floor($goal.weeklyTimeGoal / 60)}h</span>
              <span>{Math.round(($goal.timeSpentWeekly / $goal.weeklyTimeGoal) * 100)}% achieved</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
