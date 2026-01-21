import { useStore } from '@nanostores/react';
import { AnimatePresence,motion, MotionConfig } from 'framer-motion';
import { Award, Bell, CheckCircle2,ChevronRight, Clock, Settings2, Target, TrendingUp } from 'lucide-react';
import React, { useEffect, useRef,useState } from 'react';

import { useAccessibility } from '../../hooks/useAccessibility';
import { goalStore, setWeeklyGoal } from '../../stores/goalStore';
import { Button } from '../ui/Button';
import { Card, CardContent, CardDescription,CardHeader, CardTitle } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

export const GoalTracker: React.FC = () => {
  const $goal = useStore(goalStore);
  const { isReducedMotion } = useAccessibility();
  const [showSettings, setShowSettings] = useState(false);

  const [newLessonGoal, setNewLessonGoal] = useState($goal.weeklyGoal);
  const [notification, setNotification] = useState<{title: string, message: string} | null>(null);
  const lastShownRef = useRef<number>(0);

  // Check for goal completion and show notification
  useEffect(() => {
    if ($goal.completedThisWeek >= $goal.weeklyGoal && $goal.completedThisWeek > 0 && lastShownRef.current !== $goal.completedThisWeek) {
      const timer = setTimeout(() => {
        setNotification({
          title: 'Goal Achieved! 🏆',
          message: `You've completed your weekly goal of ${$goal.weeklyGoal} lessons. Amazing work!`
        });
      }, 0);
      
      lastShownRef.current = $goal.completedThisWeek;
      
      const hideTimer = setTimeout(() => setNotification(null), 5000);
      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
  }, [$goal.completedThisWeek, $goal.weeklyGoal]);

  const handleUpdateGoal = () => {
    setWeeklyGoal(newLessonGoal);
    setShowSettings(false);
  };

  const lessonProgress = Math.min(($goal.completedThisWeek / $goal.weeklyGoal) * 100, 100);
  const timeProgress = Math.min(($goal.timeSpentWeekly / $goal.weeklyTimeGoal) * 100, 100);

  return (
    <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
      <div className="space-y-6">
        <AnimatePresence>

        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="bg-success/10 border border-success/20 rounded-xl p-4 flex items-start gap-3"
            role="alert"
            aria-live="assertive"
          >
            <div className="p-2 bg-success/20 rounded-full text-success">
              <Award className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h5 className="text-sm font-bold text-success">{notification.title}</h5>
              <p className="text-xs text-text-secondary">{notification.message}</p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-text-tertiary hover:text-text-secondary transition-colors"
            >
              <Bell className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle className="text-lg">Learning Goals</CardTitle>
            <CardDescription>Set and track your weekly achievements</CardDescription>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setShowSettings(!showSettings)}
            className={showSettings ? 'bg-surface-secondary' : ''}
          >
            <Settings2 className="w-4 h-4 mr-2" />
            Adjust
          </Button>
        </CardHeader>
        <CardContent>
          {showSettings ? (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4 mb-6 p-4 bg-surface-secondary rounded-xl border border-border-subtle"
            >
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                  Weekly Lesson Goal
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="20" 
                    value={newLessonGoal}
                    onChange={(e) => setNewLessonGoal(parseInt(e.target.value))}
                    className="flex-1 accent-brand-primary"
                  />
                  <span className="text-lg font-bold text-brand-primary w-8 text-center">{newLessonGoal}</span>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" onClick={() => setShowSettings(false)}>Cancel</Button>
                <Button variant="primary" size="sm" onClick={handleUpdateGoal}>Save Changes</Button>
              </div>
            </motion.div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Lesson Goal */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">Weekly Lessons</p>
                    <p className="text-xs text-text-tertiary">Progress toward your goal</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-text-primary">{$goal.completedThisWeek}</span>
                  <span className="text-sm text-text-tertiary"> / {$goal.weeklyGoal}</span>
                </div>
              </div>
              <ProgressBar 
                value={lessonProgress} 
                variant={lessonProgress >= 100 ? 'success' : 'primary'} 
                size="md"
              />
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-text-tertiary">
                <span>0%</span>
                <span>{Math.round(lessonProgress)}% Achieved</span>
                <span>100%</span>
              </div>
            </div>

            {/* Time Goal */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-secondary/10 rounded-lg text-brand-secondary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">Study Time</p>
                    <p className="text-xs text-text-tertiary">Minutes spent this week</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-text-primary">{$goal.timeSpentWeekly}</span>
                  <span className="text-sm text-text-tertiary"> / {$goal.weeklyTimeGoal}m</span>
                </div>
              </div>
              <ProgressBar 
                value={timeProgress} 
                variant={timeProgress >= 100 ? 'success' : 'secondary'} 
                size="md"
              />
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-text-tertiary">
                <span>0%</span>
                <span>{Math.round(timeProgress)}% Achieved</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-primary" />
              Activity Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[160px] flex items-end justify-between gap-1 px-2">
              {$goal.dailyProgress.map((minutes, i) => {
                const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
                const height = Math.max((minutes / ($goal.weeklyTimeGoal / 5)) * 100, 4); // max 20% of weekly goal per day for scale
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-primary border border-border-subtle rounded px-2 py-1 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-lg">
                      {minutes} mins
                    </div>
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.min(height, 100)}%` }}
                      className={`w-full max-w-[32px] rounded-t-sm transition-colors ${
                        minutes > 0 ? 'bg-brand-primary/60 group-hover:bg-brand-primary' : 'bg-surface-tertiary'
                      }`}
                    />
                    <span className="text-[10px] font-bold text-text-tertiary">{days[i]}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500" />
              Milestones
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-surface-secondary rounded-lg border border-border-subtle group hover:border-brand-primary/30 transition-colors cursor-pointer">
              <div className={`p-2 rounded-full ${$goal.dailyStreak >= 3 ? 'bg-orange-500 text-white' : 'bg-surface-tertiary text-text-tertiary'}`}>
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-text-primary">3 Day Streak</p>
                <p className="text-[10px] text-text-tertiary">{$goal.dailyStreak}/3 days</p>
              </div>
              {$goal.dailyStreak >= 3 ? <CheckCircle2 className="w-4 h-4 text-success" /> : <ChevronRight className="w-4 h-4 text-text-tertiary" />}
            </div>

            <div className="flex items-center gap-3 p-3 bg-surface-secondary rounded-lg border border-border-subtle group hover:border-brand-primary/30 transition-colors cursor-pointer">
              <div className={`p-2 rounded-full ${$goal.completedThisWeek >= $goal.weeklyGoal ? 'bg-brand-primary text-white' : 'bg-surface-tertiary text-text-tertiary'}`}>
                <Target className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-text-primary">Goal Crusher</p>
                <p className="text-[10px] text-text-tertiary">Finish weekly goal</p>
              </div>
              {$goal.completedThisWeek >= $goal.weeklyGoal ? <CheckCircle2 className="w-4 h-4 text-success" /> : <ChevronRight className="w-4 h-4 text-text-tertiary" />}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </MotionConfig>
);
};
