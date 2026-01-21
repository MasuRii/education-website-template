import { persistentAtom } from '@nanostores/persistent';

export interface GoalData {
  weeklyGoal: number; // number of lessons or courses
  completedThisWeek: number;
  dailyStreak: number;
  lastActiveDate: string | null;
  timeSpentWeekly: number; // in minutes
  weeklyTimeGoal: number; // in minutes
  dailyProgress: number[]; // 7 elements for the week
}

export const goalStore = persistentAtom<GoalData>('goal-data', {
  weeklyGoal: 5,
  completedThisWeek: 0,
  dailyStreak: 0,
  lastActiveDate: null,
  timeSpentWeekly: 0,
  weeklyTimeGoal: 300, // 5 hours
  dailyProgress: [0, 0, 0, 0, 0, 0, 0],
}, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const updateDailyActivity = (minutes: number) => {
  const current = goalStore.get();
  const now = new Date();
  const today = now.toISOString().split('T')[0]!;
  const dayOfWeek = now.getDay(); // 0 is Sunday
  
  const newDailyProgress = [...current.dailyProgress];
  const currentValue = newDailyProgress[dayOfWeek] ?? 0;
  newDailyProgress[dayOfWeek] = currentValue + minutes;
  
  let newStreak = current.dailyStreak;
  if (current.lastActiveDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0]!;
    
    if (current.lastActiveDate === yesterdayStr) {
      newStreak += 1;
    } else if (current.lastActiveDate === null || current.lastActiveDate < yesterdayStr) {
      newStreak = 1;
    }
  }

  goalStore.set({
    ...current,
    lastActiveDate: today,
    dailyStreak: newStreak,
    timeSpentWeekly: current.timeSpentWeekly + minutes,
    dailyProgress: newDailyProgress
  });
};

export const incrementCompletedLessons = () => {
  const current = goalStore.get();
  goalStore.set({
    ...current,
    completedThisWeek: current.completedThisWeek + 1
  });
};

export const setWeeklyGoal = (goal: number) => {
  const current = goalStore.get();
  goalStore.set({
    ...current,
    weeklyGoal: goal
  });
};
